# AGENTS.md — 内容创作约束

本站点基于 Astro + Cactus 主题，内容位于 `src/content/` 目录，包含三种集合类型。写作或修改内容时必须遵守以下约定。

## 内容类型选择

| 集合 | 目录 | 适用场景 |
| --- | --- | --- |
| **post** | `src/content/post/<类别>/` | 完整文章：技术教程、读书文章、长篇随笔 |
| **note** | `src/content/note/` | 短内容：知识点、阅读摘录、灵感 |
| **tag** | `src/content/tag/` | 统一管理标签的名称、描述和介绍 |

选择原则：

- **post**：适合完整文章，例如技术教程、读书文章、长篇随笔。有明确主题、成体系的内容一律用 post，按类别放入对应子目录。
- **note**：适合短内容，例如知识点、阅读摘录、灵感。一句话到几段话的碎片内容用 note，不要写成 post。
- **tag**：统一管理标签的名称、描述和介绍。新增标签时同步在 `src/content/tag/` 建立对应的 tag 文件；不要在 post/note 里随意发明无人管理的标签。

## front matter 规范

### post（`src/content/post/<类别>/<slug>.md`）

```yaml
---
title: 文章标题            # 必填，最长 60 字符
description: 一句话摘要     # 必填
publishDate: 2024-11-06    # 必填
tags:                      # 可选，会自动去重转小写
  - JavaScript
# draft: true              # 可选，草稿不发布
# pinned: true             # 可选，置顶（最多 3 篇）
# issue: 42                # 可选，评论对应的 GitHub issue 编号；不填按文章路径自动匹配
---
```

类别即子目录名，现有四大类：`tech`（技术，下分 `algorithm` 算法、`web` 前端/Web）、`reading`（读书文章）、`writing`（写作随笔）、`life`（生活记录）。新文章归入最贴近的一类；确需新类别时才新建子目录。

### note（`src/content/note/<slug>.md`）

```yaml
---
title: 笔记标题            # 必填，最长 60 字符
publishDate: 2024-11-06T00:00:00Z   # 必填，ISO 8601 格式（带时区）
description: 可选摘要
---
```

### tag（`src/content/tag/<slug>.md`）

```yaml
---
title: 标签显示名          # 可选，默认用文件名
description: 这个标签涵盖什么内容的说明
---
```

tag 文件的文件名（slug）就是标签 ID，post/note 的 `tags` 数组里写的标签会链接到 `/tags/<tag>/` 页面。

## 其他约束

- 标题 `title` 上限 60 字符；`description` 是必填项且用于列表摘要与 SEO，不要留空。
- 文件使用 Markdown（`.md`）或 MDX（`.mdx`），正文为简体中文。
- 新增/修改内容后运行 `npm run build` 验证，构建失败（schema 校验不通过）不得提交。
