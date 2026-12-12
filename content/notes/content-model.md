---
title: "四类内容如何分工"
description: "Posts 放完整文章，Projects 记录可验证的项目，Notes 保存短记录，Collections 收集带个人注释的链接；四类内容统一使用 Markdown 和构建时校验。"
publishedAt: 2026-12-04
tags: ["内容模型", "Astro"]
mood: "清晰"
fragment: "这次整理网站时，最重要的决定不是增加栏目，而是明确每类内容的边界："
continuation: "Posts 放完整文章，Projects 记录可验证的项目，Notes 保存短记录，Collections 收集带个人注释的链接。"
---

这次整理网站时，最重要的决定不是增加栏目，而是明确每类内容的边界：

- **Posts**：有完整论述和上下文的文章。
- **Projects**：能够说明问题、实现方式和当前状态的项目。
- **Notes**：暂时不需要展开，但值得保留的记录。
- **Collections**：外部资源加上自己的注释，而不是单纯搬运链接。

所有内容都存放在项目根目录的 `content/`，由 Astro 在构建时读取。新增内容不需要修改页面代码。
