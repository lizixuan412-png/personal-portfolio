# 组件约定

- `components/` 放跨区块复用的基础 UI；页面专属内容放 `sections/`。
- 组件保持单一职责，语义化 HTML 优先；按钮用于动作，链接用于导航。
- 内容从 `data/` 读取，避免把个人事实写进展示组件。
- 动画在 `animations/` 或 `hooks/` 中封装；支持 `prefers-reduced-motion`，不让动效阻断阅读。
- 视觉变量统一来自 `styles/`；新增变量先更新设计系统文档。
