# 贯穿模型的滚动运动

- **首屏：** Three.js 模型固定在右侧，保持原首屏展示尺寸与位置。
- **首屏到 About：** GSAP ScrollTrigger 以 `.hero` 为触发区，从 `top top` 到 `bottom top` 按滚动进度同步将模型缩至 50%，并按视口宽度计算目标位置，停靠在左侧约 2.5vw；滚动反向时沿原路径返回。
- **About 之后：** ScrollTrigger 从 About 离场开始，到 Contact 结束，持续发送归一化进度；Three.js 渲染循环仅改变陀螺仪 x/y/z 角度，模型屏幕位置不再移动。总旋转约为 Y 轴 2.2 圈、X 轴 0.625 圈、Z 轴 0.4 圈。
- **手机与减少动态效果：** 手机保留原生页面布局与滚动；`prefers-reduced-motion` 下关闭此滚动变换，展示静态模型。
- **实际检查：** Chromium 1914×1230 检查：滚动到 About 后模型 `x ≈ 47.85px`、缩放 50%；再滚到后续章节 `x` 仍为 `47.85px`，旋转进度从 `0` 增至 `0.825`。390×844 检查保持 `position: relative` 且文档宽度未超出视口。TypeScript 检查和 Vite 生产构建通过。
