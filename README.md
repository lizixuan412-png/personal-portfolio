# 个人作品集网站

个人作品集网站，围绕 **Business × Engineering × AI** 展示线上创业实践、商业案例分析、ESP32 工程实践、竞赛奖项与组织协作经历。网站使用 Vite、React、TypeScript、Tailwind CSS、GSAP 和 Three.js。

## 环境要求

- Node.js 22.12 或更高版本
- npm

## 本地开发

```bash
npm ci
npm run dev
```

开发服务器启动后，打开终端显示的本地地址。

## 类型检查与生产构建

```bash
npm run typecheck
npm run build
npm run preview
```

构建产物输出到 `dist/`。`npm run preview` 可在本机预览生产构建。

## GitHub Pages 部署

正式网站：https://lizixuan412-png.github.io/personal-portfolio/

仓库包含 `.github/workflows/deploy-pages.yml`：向 `main` 或 `master` 推送后会运行类型检查、构建并通过 GitHub Actions 发布 Pages，也可在 Actions 页面手动运行。

首次部署前：

1. 将代码推送到 GitHub 仓库。
2. 在仓库 **Settings → Pages → Build and deployment** 中将 **Source** 设为 **GitHub Actions**。
3. 检查 **Actions** 页面中的构建与部署状态，并打开正式网址核对页面与静态资源。

Vite 会在 Actions 中根据仓库名自动设置站点路径：普通项目仓库使用 `/<仓库名>/`，名称以 `.github.io` 结尾的用户/组织站点使用根路径 `/`。无需手动改资源或锚点路径。

## 修改网站内容

- 页面文案、奖项、项目和联系方式：编辑 `src/data/sections.ts`。
- 个人事实与公开范围核验记录：查看 `docs/PROFILE.md`；不要把未确认的信息写入实际展示的页面数据。
- 页面结构与交互：查看 `src/App.tsx`、`src/sections/` 和 `src/components/`。
- 视觉样式：查看 `src/styles/` 与 `src/sections/portfolio.css`。
- ESP32 项目图片：替换 `public/projects/esp32/` 内对应图片，并保留准确的图片说明及来源。
- 网站图标：`public/favicon.svg`。

修改后运行 `npm run typecheck` 和 `npm run build`，并在桌面与移动端浏览器检查页面、导航、项目详情、图片和联系方式。

## 相关文档

- [网站设计评审](docs/design-review.md)
- [第二轮修订记录](docs/revision-log.md)
- [生产候选验收报告](docs/test-report.md)
- [项目工作流](docs/WORKFLOW.md)
