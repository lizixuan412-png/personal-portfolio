import { lazy, Suspense } from "react";
import { ArrowDownRight } from "lucide-react";

const ExperienceObject = lazy(() => import("../components/ExperienceObject").then((module) => ({ default: module.ExperienceObject })));

export function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy" id="apply">
        <p className="eyebrow"><span className="eyebrow-dot" /> 个人简介&nbsp; / &nbsp;2027 国创赛申请</p>
        <p className="hero-kicker">中山大学 · 创新创业实验班</p>
        <h1 id="hero-title">商工交叉背景，<br /><span className="title-accent">关注商业运营</span></h1>
        <p className="hero-summary">申请加入 2027 国创赛跨学科团队<br className="mobile-break" /><span className="summary-separator">/</span> 商业运营与商业分析</p>
        <p className="hero-description">有商业分析、线上运营实践和项目策划基础，<br className="desktop-break" />也参与过基于 ESP32 的机器人制作与开发。</p>
        <a className="hero-cta" href="#experience">
          <span>了解我的经历</span><span className="cta-icon"><ArrowDownRight size={18} strokeWidth={1.7} /></span>
        </a>
      </div>
      <Suspense fallback={<div className="experience-loading" role="img" aria-label="交互视觉正在加载" />}>
        <ExperienceObject />
      </Suspense>
      <a className="scroll-cue" href="#experience"><span>继续了解</span><span className="scroll-line" /></a>
    </section>
  );
}
