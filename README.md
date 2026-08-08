# 开元地方志 · 350204.xyz

一个关于厦门原开元区（1948—2003）的现代城市记忆网站。内容涵盖行政沿革、开元路骑楼、筼筜港与筼筜湖、虎溪岩、百家村及地方地名。

## 技术栈

- Next.js 16 App Router
- React 19 + TypeScript
- 纯静态导出，无数据库、API 或服务器运行时
- Vercel Web Analytics
- Vercel Speed Insights

## 本地开发

需要 Node.js `22.13.0` 或更高版本。

```bash
npm ci
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)。

## 质量检查

```bash
npm run check
```

该命令会依次执行 ESLint 和生产构建。`next build` 完成后，静态文件位于 `out/`。

## 使用 GitHub + Vercel 部署

1. 在 GitHub 新建仓库，将本项目推送到 `main` 分支。
2. 在 Vercel 控制台选择 **Add New → Project**，导入该仓库。
3. Framework Preset 保持 **Next.js**；无需修改构建命令或输出目录。
4. 部署完成后，在项目侧栏分别打开 **Analytics** 与 **Speed Insights**，点击启用。
5. 在 **Settings → Domains** 添加 `350204.xyz`，按提示配置 DNS。

连接 GitHub 后，推送到普通分支或创建 Pull Request 会产生预览部署，合并到 `main` 会发布生产版本。

## 内容与图片

网站是非官方、非商业的地方文化整理项目。正文优先引用厦门党史方志、思明区档案和政府公开资料；配图来源标示在对应图注与资料页中。
