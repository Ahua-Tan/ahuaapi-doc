# Ahua API 文档

使用 VitePress 构建并发布到 GitHub Pages。

## 更新内容

1. 在 GitHub 打开 `docs/` 下对应的 Markdown 文件，点击编辑。
2. 提交到 `main`，或把编辑分支的 PR 合并到 `main`。
3. 到 Actions 查看 `Publish documentation`。部署完成后刷新文档页面。

新文章直接放进 `docs/guide/`、`docs/clients/`、`docs/api/` 或 `docs/support/`。每篇使用一个一级标题，侧栏会在构建时读取标题。可选的 `sidebarOrder` 前置字段控制同一分组内的排序，数值小的排前面。截图放在 `docs/public/images/`，用 `![说明](/images/文件名.webp)` 引用。

## 本地查看

```powershell
npm ci
npm run docs:dev
```

首次启用发布时，在仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。推送后会生成项目站 `https://ahua-tan.github.io/newapi-doc/`。使用 `npm run docs:build` 检查生产构建，使用 `npm run docs:preview` 查看构建产物。
