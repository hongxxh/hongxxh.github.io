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

在 `src/content/post/<类别>/` 下新建 `.md` 文件即可，文章列表、标签页、搜索索引自动生成。

### 部署

`npm run build` 后将 `dist/` 推送到 GitHub Pages（hongxxh.github.io）。

### 站点地图

- Google: https://search.google.com/search-console
- Bing: https://www.bing.com/webmasters/about
