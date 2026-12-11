## 一些文章

一些简单的印记。
我从天空中飞过，但天空中没有留下我的痕迹。而 bug 中会有。

### 技术栈：Astro + Cactus 主题

基于 [astro-theme-cactus](https://github.com/chrismwilliams/astro-theme-cactus)（v8.3.0）：Tailwind CSS 4、expressive-code 代码高亮、pagefind 全文搜索、RSS、sitemap、OG 图自动生成、明暗主题切换。

- 文章：`src/content/post/<类别>/<文章>.md`（post：完整文章）
- 站点配置：`src/site.config.ts`（站点标题、作者、导航、语言等）
- 静态资源：`public/`

### 文章 front matter

```yaml
---
title: 文章标题
description: 摘要
publishDate: 2024-11-06
tags:
  - JavaScript
---
```

### 常用命令

```bash
npm install      # 安装依赖
npm run dev      # 本地开发 http://localhost:4321
npm run build    # 构建到 dist/（postbuild 自动生成 pagefind 搜索索引）
npm run preview  # 预览构建产物
```

### 写新文章

1. 复制 [文章模板](templates/post.md) 到 `src/content/post/<类别>/<文章>.md`。现有类别：`tech/algorithm`、`tech/web`、`reading`、`writing`、`life`。
2. 填写 front matter：`title`（最长 60 字符）、`description`（必填）、`publishDate`（`YYYY-MM-DD`）、`tags`（标签需在 `src/content/tag/` 有对应文件，新增标签请先建 tag 文件）。
3. 用 Markdown 写正文；暂不发布可加 `draft: true`。
4. 运行 `npm run build` 验证，通过后提交。文章列表、标签页、搜索索引自动生成。

### 部署

`npm run build` 后将 `dist/` 推送到 GitHub Pages（hongxxh.github.io）。

### 站点地图

- Google: https://search.google.com/search-console
- Bing: https://www.bing.com/webmasters/about
