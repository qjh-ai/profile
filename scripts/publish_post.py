"""Prepare one bilingual post and optionally commit and push that pair to Pages."""
import argparse
from datetime import date
from hashlib import sha256
from pathlib import Path
import re
import subprocess
import sys
from tempfile import NamedTemporaryFile
from urllib.parse import unquote, urlsplit

from markdown_it import MarkdownIt

import yaml
from translate_local import translate

ROOT = Path(__file__).resolve().parents[1]


def digest(text):
    return sha256(text.encode()).hexdigest()


def read_post(text):
    match = re.fullmatch(r"---[ \t]*\n(.*?)\n---[ \t]*\n(.*)", text, re.S)
    if not match:
        raise ValueError("请检查 Markdown 顶部的两行 ---。")
    meta, body = yaml.safe_load(match[1]), match[2]
    if not isinstance(meta, dict) or not body.strip() or meta.get("published") is False:
        raise ValueError("缺少文章信息、正文为空或仍标记为草稿。")
    if any(not isinstance(meta.get(k), str) or not meta[k].strip() for k in ("title", "category", "summary")):
        raise ValueError("请填写 title、category 和 summary。")
    if not isinstance(meta.get("tags"), list) or not all(isinstance(v, str) for v in meta["tags"]):
        raise ValueError("请使用列表形式的 tags。")
    date.fromisoformat(str(meta.get("date")))
    if meta["title"] in ("中文标题", "English title") or "在这里撰写正文。" in body or "用一句话概括文章。" == meta["summary"]:
        raise ValueError("请先替换模板文字。")
    return meta, body


IMAGE_TYPES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".svg"}


def check_images(folder, body):
    for block in MarkdownIt().parse(body):
        for token in block.children or []:
            if token.type != "image":
                continue
            link = urlsplit(token.attrGet("src"))
            if link.scheme or link.netloc or link.path.startswith("/"):
                continue
            path = folder / unquote(link.path)
            if (not path.resolve().is_relative_to(folder.resolve() / "images")
                    or not path.is_file() or path.suffix.lower() not in IMAGE_TYPES):
                raise ValueError(f"请检查 images/ 下的图片文件：{link.path}")


def prepare(folder, manual):
    zh, en = folder / "zh.md", folder / "en.md"
    if any(p.is_symlink() for p in (folder, zh, en, folder / "images")):
        raise ValueError("请使用实际文件和目录。")
    source = zh.read_text(encoding="utf-8")
    meta, body = read_post(source)
    check_images(folder, body)
    current = en.read_text(encoding="utf-8") if en.exists() else None
    if current is not None:
        previous, previous_body = read_post(current)
        if manual or previous.get("source_sha256") == digest(source):
            if str(previous["date"]) != str(meta["date"]):
                raise ValueError("中英文稿日期不一致。")
            check_images(folder, previous_body)
            return source, current
        # An edited or hand-written translation is never overwritten.
        checksum, _, payload = current.partition("\n")
        if not previous.get("source_sha256") or checksum != "---" or not payload.startswith("# generated: "):
            raise ValueError("已有人工英文稿。核对后加 --use-existing 保留并使用它。")
        signature, _, contents = payload.partition("\n")
        if signature != "# generated: " + digest(contents):
            raise ValueError("英文稿已手动编辑。核对后加 --use-existing 保留并使用它。")
    elif manual:
        raise ValueError("没有可用的 en.md。")
    print("正在本机翻译…", flush=True)
    english, translated = translate(meta, body)
    english["source_sha256"] = digest(source)
    contents = yaml.safe_dump(english, allow_unicode=True, sort_keys=False) + "---\n" + translated
    output = "---\n# generated: " + digest(contents) + "\n" + contents
    read_post(output)
    check_images(folder, translated)
    if zh.read_text(encoding="utf-8") != source or (en.read_text(encoding="utf-8") if en.exists() else None) != current:
        raise ValueError("翻译期间稿件有变化，请重新运行。")
    with NamedTemporaryFile("w", dir=folder, delete=False, encoding="utf-8") as tmp:
        tmp.write(output)
    Path(tmp.name).replace(en)
    return source, output


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, text=True).strip()


def publish(folder, pair):
    if git("symbolic-ref", "--short", "HEAD") != "master":
        raise ValueError("请在 master 分支运行发布。")
    git("fetch", "origin", "master")
    if git("rev-parse", "HEAD") != git("rev-parse", "FETCH_HEAD"):
        raise ValueError("本地和远程版本不同，请先核对并同步。")
    files = [folder / "zh.md", folder / "en.md"]
    if tuple(p.read_text(encoding="utf-8") for p in files) != pair:
        raise ValueError("预览期间稿件有更新，请重新运行。")
    for path in sorted((folder / "images").rglob("*")):
        if path.is_symlink():
            raise ValueError("图片目录不能包含符号链接。")
        if path.is_file() and path.suffix.lower() in IMAGE_TYPES:
            files.append(path)
    paths = [str(p.relative_to(ROOT)) for p in files]
    if git("diff", "--cached", "--name-only", "--", *paths):
        raise ValueError("本篇文章已有暂存的修改，请先检查 Git 暂存区。")
    git("add", "--", *paths)
    if not git("diff", "--cached", "--name-only", "--", *paths):
        print("中英文稿与线上仓库一致，无需重复发布。")
        return
    git("commit", "--only", "-m", f"Publish bilingual post {folder.name}", "--", *paths)
    git("push", "origin", "master")
    print("已推送中英文稿。GitHub Pages 构建完成后即可查看。")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("post", help="文章目录名或唯一的英文短名")
    parser.add_argument("--publish", action="store_true", help="翻译后一起提交中英文和图片并推送")
    parser.add_argument("--use-existing", action="store_true", help="使用核对过的现有英文稿")
    args = parser.parse_args()
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.post):
        parser.error("请填写文章目录名或英文短名。")
    folder = ROOT / "blog" / args.post
    if not folder.is_dir():
        matches = list((ROOT / "blog").glob("????-??-??-" + args.post))
        if len(matches) != 1:
            parser.error("请提供唯一的文章目录名。")
        folder = matches[0]
    pair = prepare(folder, args.use_existing)
    subprocess.run([sys.executable, str(ROOT / "scripts/preview_folio.py")], cwd=ROOT, check=True)
    print(folder / "en.md")
    if args.publish:
        publish(folder, pair)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, RuntimeError, OSError, subprocess.SubprocessError, yaml.YAMLError) as error:
        sys.exit(f"操作未完成：{error}")
