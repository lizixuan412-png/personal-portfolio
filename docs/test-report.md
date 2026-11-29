# 生产候选版本验收报告

## 范围与结论

- 日期：2026-11-29
- 测试对象：Vite 生产构建，由 `npm run preview -- --host 127.0.0.1 --port 4173` 提供，地址 `http://127.0.0.1:4173/`。
- 浏览器：Playwright CLI 驱动的 Chromium；Lighthouse 13.6.0 实验室测试。
- 最终结论：**生产构建成功；候选版本尚未达到所有发布目标。** Lighthouse Performance 为 78，低于目标 90；仓库没有可下载简历文件。没有执行部署。

## 本轮修复

1. `index.html` 从“开发中”占位改为正式页面标题/描述，加入 Open Graph 与 Twitter 基础分享字段。
2. `vite.config.ts` 配置相对 `base: "./"`；favicon 与三张 ESP32 项目图使用站点基址，兼容项目子路径。
3. 动画库改为延迟动态导入；`prefers-reduced-motion` 下跳过滚动模型旅程并停止 3D 连续 RAF 循环。
4. 修正 Canvas/模型容器的 ARIA 角色、导航链接可访问名称；调整低对比度正文和小标签颜色。
5. 新增有效的 `public/robots.txt`。

## 检查结果

| 检查项 | 状态 | 实测结果 |
|---|---|---|
| TypeScript 类型检查 | 通过 | `npm run typecheck` 成功（最终执行）。 |
| 生产构建 | 通过，有警告 | `npm run build` 成功。`ExperienceObject` chunk 为 548.99 kB，超过 Vite 500 kB 提示阈值；已分离为动态 chunk，但体积仍大。 |
| 浏览器 Console | 通过 | 最终生产浏览器会话：0 errors、0 warnings。 |
| 网络请求 | 通过 | 生产预览静态请求及子路径模拟请求均返回 200；Playwright `requestfailed` 为空。 |
| 图片加载/资源路径 | 通过 | ESP32 三张 JPG 均完成加载；favicon 返回 200。子路径下路径为 `/portfolio/projects/esp32/...` 和 `/portfolio/favicon.svg`。 |
| 导航及锚点 | 通过 | 所有页内 href 均对应页面元素；点击“项目”后 URL 为 `#works`。 |
| 项目详情交互 | 通过 | 项目使用原生 `details/summary`；键盘聚焦 summary 并按 Enter 后可展开。 |
| 外部链接 | 不适用/部分未验证 | 当前没有 `http(s)` 外部链接或邮箱链接。电话 URI 存在；微信使用 `weixin://`，能否打开依赖设备上的微信客户端，本环境未验证。 |
| 简历下载 | 未通过 | 仓库没有 PDF/简历文件，也没有下载入口；`public/resume` 目前只有 `.gitkeep`。 |
| 移动端响应式 | 通过（布局） | 实测 1440×900、1280×800、768×1024、390×844；各视口 `documentElement.scrollWidth` 等于 viewport。Contact 390px 内容列 350px，未溢出。已保存四种视口截图。 |
| 键盘导航/焦点 | 通过（基础路径） | Tab 顺序遍历品牌、五个导航项、首屏链接和选择按钮；焦点轮廓可见；项目详情 Enter 操作成功。读屏器和完整辅助技术审查未执行。 |
| prefers-reduced-motion | 通过（Chromium 模拟） | `matchMedia` 命中 reduce；CSS `scroll-behavior:auto`；仪器化 reload 后 RAF 调度数为 0。实体操作系统辅助设置未另行测试。 |
| 首屏加载速度 | 未达到目标 | Lighthouse 移动实验室：FCP 0.8s、LCP 0.8s、Speed Index 1.1s、TTI 3.3s、CLS 0。 |
| 滚动动画性能 | 部分通过/设备覆盖不足 | 本地 Chromium 合成滚动 1.2s 记录 195 帧、平均间隔 6.2ms、最大间隔 16.8ms。该数字是本机实验室观测，不代表低端真机性能；未在实体手机/不同 GPU 上测量。 |
| SEO 基础 | 通过 | Lighthouse SEO 100；有 `zh-CN`、单一 H1、正式 title/description、favicon、robots.txt、OG/Twitter 标题/描述。 |
| 标题、描述、favicon、社交分享 | 通过（基础字段） | 浏览器实测 title、description、OG/Twitter title/description/card 与 favicon 均存在。因没有确认的线上域名和分享封面，未设置 canonical、`og:url` 或 `og:image`；社交卡片展示效果未在社交平台实测。 |
| GitHub Pages 子路径 | 通过（静态模拟） | 使用生产 `dist` 在 `/portfolio/` 前缀下提供页面；主 JS/CSS、favicon 和三张照片均从前缀下加载，HTTP 200，无请求失败。真实 GitHub Pages 尚未部署，平台配置/404 行为未实测。 |

## Lighthouse 分数

执行命令：

```powershell
npx --yes lighthouse http://127.0.0.1:4173/ --chrome-flags="--headless=new --no-sandbox" --output=json --output-path=output/lighthouse-production.json --quiet
```

最终 Lighthouse 13.6.0 分数（0–100）：

| 类别 | 分数 | 目标 | 结果 |
|---|---:|---:|---|
| Performance | 78 | ≥90 | 未达到 |
| Accessibility | 100 | ≥90 | 达到 |
| Best Practices | 100 | ≥90 | 达到 |
| SEO | 100 | ≥90 | 达到 |

Performance 的主要瓶颈为总阻塞时间 990ms、主线程工作约 3.9s，首方 JS 执行约 2.6s；Lighthouse 发现接近 900ms 的长任务。虽然已将 GSAP/ScrollTrigger 从初始同步依赖中拆分并将主入口 gzip 体积从约 121 kB 降至约 76 kB，Performance 分数仍未达标。`ExperienceObject` 仍约 549 kB；性能分数会受 Lighthouse 移动 CPU/网络模拟影响，但本报告保留本轮实际值，不作推测性调整。

本轮首次 Lighthouse 在修复前曾测得 Performance 79、Accessibility 90、Best Practices 100、SEO 91。最终复测为 78/100/100/100；性能未改善，辅助功能和 SEO 检查有所提升。Lighthouse JSON 原始结果保存在 `output/lighthouse-production.json`。

## GitHub Pages 部署准备复核（2026-11-29）

- Vite 在 GitHub Actions 中根据 `GITHUB_REPOSITORY` 设置 `/<仓库名>/`；`.github.io` 用户/组织站点使用 `/`。本地可用 `VITE_BASE_PATH` 覆盖进行路径模拟。
- 用 `GITHUB_ACTIONS=true`、`GITHUB_REPOSITORY=owner/portfolio` 执行 `npm run build`，生成的 HTML 中脚本、样式与 favicon 均指向 `/portfolio/` 前缀。
- 生产资源由真实 Chromium 在 `http://127.0.0.1:4174/portfolio/` 加载。主脚本、样式、favicon、GSAP/ScrollTrigger 分块和三张 ESP32 图片均返回 HTTP 200；390×844 布局无横向溢出；控制台 0 错误、0 警告。
- 根路径生产预览 `http://127.0.0.1:5173/` 的手机视口复核：标题、favicon、全部导航目标存在；`#apply` 导航点击后地址片段更新；390px 页面宽度等于视口宽度。
- `npm ci` 干净安装成功，npm audit 报告 0 vulnerabilities；`npm run typecheck` 与 `npm run build` 成功。生产构建仍有 548.99 kB 的 `ExperienceObject` chunk 警告。
- 凭证扫描未发现疑似 API Key、Token、私钥或凭证赋值；排除生成目录后未发现 `.env`、密钥证书、Office/PDF 私人文件。电话和微信在源码及素材清单中出现，是本人明确要求作为网站联系方式展示的内容。
- 奖项、创业/课程/工程经历和联系方式均依照本人提供的文字、材料与发布要求记录在 `docs/PROFILE.md`；没有年份、身份、业绩数据或机器人功能等超出材料的扩写。
- GitHub Pages Actions 工作流已配置，但因没有 Git commit 或远程仓库，尚未运行 GitHub 上的 CI 或部署；线上页面、动画和移动端仍待发布后实测。
- `dist/` 与浏览器/报告临时输出列入 `.gitignore`，不会被常规 `git add -A` 纳入仓库。

## 截图证据

- [1440×900 生产全页](../output/playwright/final-1440x900.png)
- [1280×800 生产全页](../output/playwright/final-1280x800.png)
- [768×1024 生产全页](../output/playwright/final-768x1024.png)
- [390×844 生产全页](../output/playwright/final-390x844.png)
- [390×844 首屏视口（含 3D 模型）](../output/playwright/mobile-hero-after-load.png)

截图由生产预览真实浏览器生成。长页面截图对 WebGL 画布的捕捉可能与实际视口截图不同，3D 首屏以单独视口截图为观察依据。

## 未通过与未验证

### 未通过

- Performance 78/100，未达 90 目标；特别是 TBT 990ms，低端设备首屏交互响应风险仍存在。
- 简历下载功能与文件尚不存在。
- 构建仍有 548.99 kB 的 3D chunk 警告。

### 未验证

- 电话拨号与微信自定义协议在真实手机上能否唤起目标应用。
- 实体手机、低端 GPU、其他浏览器及屏幕阅读器行为。
- 真正的 GitHub Pages 部署环境、部署 action 和线上 404 路由配置。
- 社交平台对 OG/Twitter 卡片的实际抓取；缺少已确认域名和分享图片。
- 页面没有普通外部网站链接，因此无法实测第三方目标站点可用性。

## 部署门槛

最终 TypeScript 检查和生产构建已成功，但由于 Performance 目标未达、简历下载缺失及若干真实设备/部署环境未验证，本轮验收结论为**有条件未通过，不建议将其标记为生产验收完成**。没有执行部署。若用户决定进入部署阶段，应先决定简历下载是否属于本次范围并提供批准文件；性能目标若要求严格 ≥90，还需继续针对 Three.js/主线程进行优化后重新运行 Lighthouse。
