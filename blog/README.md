# 新增中英文博客文章

在网站项目根目录运行以下命令。把最后的英文短名改成新文章的主题，它会成为网址的一部分。

```bash
python3 scripts/new_post.py causal-inference
```

脚本按当天日期创建一个新文件夹，包含中文稿 `zh.md`、英文稿 `en.md` 和共用的 `images/`。指定日期可加 `--date 2026-12-19`。也可以直接复制任一已有文章目录并改名。发布后保留目录名，避免旧链接失效。

## 编辑

每份 Markdown 的开头保留以下五个字段。中英文标题、分类、标签和摘要分别填写，两份日期保持一致。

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

## 预览和发布

本地预览需要 Python 3.9+ 和 `markdown-it-py`、`PyYAML`、`Pygments`。从项目根目录运行：

```bash
python3 scripts/preview_folio.py
```

打开项目根目录的 `index.html`，检查文章、图片和中英文切换。本地预览文件不提交。GitHub Pages 使用 Jekyll 构建，部分排版可能与本地预览略有差异。

把下面的目录名替换为新文章的实际目录，确认只包含准备公开的内容后再推送：

```bash
git add -- blog/2026-12-19-causal-inference/
git diff --cached --stat
git commit -m "Publish bilingual post on causal inference"
git push origin master
```

部署完成后，到 [博客](https://jiehong-qiu.com/blog/) 检查新版。文章索引由 GitHub Pages 自动生成，新增文章无需编辑 JavaScript。
