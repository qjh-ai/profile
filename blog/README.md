# 只写中文，发布双语博客

在网站项目根目录打开终端。以 `causal-inference` 为例，把它换成你想使用的英文网址短名。

## 1. 创建中文稿

```bash
python3 scripts/new_post.py causal-inference
```

打开脚本打印的 `zh.md`，填写中文标题、分类、标签、摘要和正文。脚本会创建以当天日期和英文短名命名的目录，还会创建一个共用的 `images/` 文件夹。指定日期可加 `--date 2026-12-20`。发布后保留目录名，避免旧链接失效。

## 2. 翻译并发布

```bash
python3 scripts/publish_post.py causal-inference --publish
```

这条命令会在本机生成 `en.md`、刷新预览，然后把该篇文章的中英文稿和 `images/` 下支持的图片一起提交并推送到 GitHub Pages。请只放准备公开的图片（PNG、JPEG、WebP、GIF、AVIF 或 SVG）。GitHub Pages 构建完成后可查看[中文博客](https://jiehong-qiu.com/blog/)和[英文博客](https://jiehong-qiu.com/blog/?lang=en)。同名文章有多篇时请用完整目录名。

- **先看译文**　去掉 `--publish` 即可只翻译并预览。打开项目根目录的 `index.html` 或查看生成的 `en.md`。建议核对术语、数字和引文。满意后再运行带 `--publish` 的命令，中文没变就沿用已有译文。
- **更新中文稿**　修改 `zh.md`，再次执行发布命令。未人工改动的自动译文会随中文更新。请保留生成文件开头的校验信息。
- **保留人工译文**　已有的两篇旧文和手工修改过的英文稿不会被自动覆盖。核对两份稿件一致后，可以加 `--use-existing --publish` 使用现有英文稿。需要重新机翻时请先将人工译文备份到项目外并移出文章目录。
- **翻译失败**　请检查终端提示，修改后重试。翻译和校验通过前不会执行推送。正文过长时可分段，单行不超过 1400 字。若完成本地提交后网络中断，请用 `git status` 和 `git log -1` 核对本地提交，再用 `git push origin master` 重试。
- **运行环境**　用本机 Ollama 的 `qwen2.5:3b` 模型翻译，脚本会在需要时临时启动 Ollama。预览使用 Python 3.9+ 和 `markdown-it-py`、`PyYAML`、`Pygments`。发布使用 `master` 分支，需要 GitHub 推送权限。直接推送中文文件到 GitHub 不会运行本地翻译。
- **仅刷新预览**　运行 `python3 scripts/preview_folio.py`。本地预览文件不提交。线上使用 Jekyll 构建，排版可能略有差异。

## Markdown 示例

```yaml
---
title: "文章标题"
date: "2026-12-19"
category: "计量经济学"
tags: ["因果推断", "Python"]
summary: "这篇文章讨论如何区分相关性与因果效应。"
---
```

正文支持段落、列表、表格、超链接、引用和图片。用二级、三级标题自动生成文章目录。图片放进文章目录下的 `images/`，建议用不含空格的英文文件名。内容示例：

~~~~markdown
## 研究问题

![研究设计图](images/design.png)

### 估计方法

$$
y_i = \alpha + \beta x_i + \varepsilon_i
$$

```python
def predict(x, alpha, beta):
    return alpha + beta * x
```

## 参考文献

1. [文献标题](https://example.org/)
~~~~

公式在需要时从 jsDelivr 加载 MathJax，预览公式需要联网。正文中如需展示 Liquid 模板语法，请使用 Jekyll 的 raw 标签。两个语言版本按目录自动配对，仅有一个版本时会显示可用语言。日期用于倒序排列，首页显示前三篇。不要将私密草稿推送到公开仓库。
