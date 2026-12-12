---
title: "puxin.me"
summary: "把文章、项目和日常记录放在一起的个人网站，支持搜索和 RSS 订阅。"
kind: "应用"
icon: "panels-top-left"
subtitle: "个人网站与数字花园"
description: "使用 Astro、React islands 与 Base UI 构建的静态个人网站；内容以 Markdown 管理，支持搜索、筛选与 RSS。"
publishedAt: 2026-12-04
year: "2026"
role: "设计 / 开发"
status: "持续维护"
stack: ["Astro", "React", "Base UI", "TypeScript"]
cover: orbit
featured: true
order: 1
---

这个网站同时是内容归档和一次技术实践：让普通页面保持静态，只在确实需要客户端状态的地方加载 JavaScript。

## 内容模型

Posts、Projects、Notes 和 Collections 分别对应四类 Markdown 内容。`src/content.config.ts` 使用 Zod 校验标题、日期、标签和项目元数据，错误会在构建阶段暴露。

## 交互边界

文章正文、各类列表和导航都由 Astro 直接生成 HTML。只有以下组件使用 React islands：

- 全站搜索：Base UI Dialog
- 文章分类筛选：Base UI Tabs，仅在文章分类多于一个时出现

## 构建与部署

```sh
npm run check
npm run build
```

构建结果是可部署到任意静态托管服务的 `dist/` 目录。RSS 和站点地图也在构建时生成，不依赖数据库或运行时服务。
