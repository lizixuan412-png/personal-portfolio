import { SiteHeader } from "./components/SiteHeader";
import { HeroSection } from "./sections/HeroSection";
import { useHeroIntro } from "./animations/useHeroIntro";
import { useModelJourney } from "./animations/useModelJourney";
import { portfolioSections } from "./data/sections";
import "./sections/portfolio.css";

export default function App() {
  useHeroIntro();
  useModelJourney();
  return (
    <main className="site-shell">
      <SiteHeader />
      <HeroSection />
      <div id="experience" className="portfolio-sections">
        <section className="portfolio-section about" id="about"><SectionLabel data={portfolioSections.about} /><div><h2>{portfolioSections.about.title}</h2><p className="section-lead">{portfolioSections.about.lead}</p><ul className="plain-list">{portfolioSections.about.items.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
        <section className="portfolio-section works" id="works"><SectionLabel data={portfolioSections.works} /><div><h2>{portfolioSections.works.title}</h2><p className="section-lead">{portfolioSections.works.lead}</p><div className="work-list">{portfolioSections.works.items.map((item, index) => <details className={`work-entry${index === 0 ? " venture-entry" : ""}${index === 2 ? " engineering-entry" : ""}`} key={item.title}><summary><span className="work-index">0{index + 1}</span><span className="work-title">{item.title}<small>{item.type}</small></span><span className="work-arrow">↗</span></summary><div className="work-detail"><div className="work-note"><span>{index === 0 ? "个人创业经历" : item.type}</span><strong>{index === 0 ? "个人线上创业项目" : "以事实与实践为依据"}</strong><small>{index === 0 ? "经营数据暂不公开" : "项目细节据已提供材料呈现"}</small></div><dl>{item.details.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>{index === 2 && <div className="project-gallery" aria-label="ESP32 机器人项目过程照片"><figure><img src={`${import.meta.env.BASE_URL}projects/esp32/controller-wiring.jpg`} alt="ESP32 项目控制板与传感器模块接线过程" loading="lazy" /><figcaption>控制板与传感器模块接线</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}projects/esp32/esp32-board.jpg`} alt="ESP32 控制板及电机驱动相关模块" loading="lazy" /><figcaption>ESP32 控制板与驱动模块</figcaption></figure><figure><img src={`${import.meta.env.BASE_URL}projects/esp32/robot-shell.jpg`} alt="黄色外壳的机器人装配实物" loading="lazy" /><figcaption>机器人外壳与轮组装配状态</figcaption></figure></div>}</div></details>)}</div></div></section>
        <section className="portfolio-section recognition" id="recognition"><SectionLabel data={portfolioSections.recognition} /><div><h2>{portfolioSections.recognition.title}</h2><div className="award-list">{portfolioSections.recognition.items.map(([level, title]) => <article key={title}><span>{level}</span><h3>{title}</h3></article>)}</div></div></section>
        <section className="portfolio-section leadership" id="leadership"><SectionLabel data={portfolioSections.leadership} /><div><h2>{portfolioSections.leadership.title}</h2><p className="section-lead">{portfolioSections.leadership.lead}</p><ol className="timeline">{portfolioSections.leadership.items.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ol></div></section>
        <section className="portfolio-section capabilities" id="capabilities"><SectionLabel data={portfolioSections.capabilities} /><div><h2>{portfolioSections.capabilities.title}</h2><p className="section-lead">{portfolioSections.capabilities.lead}</p><div className="capability-list">{portfolioSections.capabilities.items.map(([name, desc], i) => <article key={name}><span>0{i + 1}</span><div><h3>{name}</h3><p>{desc}</p></div></article>)}</div></div></section>
        <section className="portfolio-section contact" id="contact"><SectionLabel data={portfolioSections.contact} /><div><h2>{portfolioSections.contact.title}</h2><p className="section-lead">{portfolioSections.contact.lead}</p><div className="contact-actions"><a href="tel:13669868046">电话：13669868046</a><a href="weixin://dl/chat?lizilizi-221">微信：lizilizi-221</a></div></div></section>
      </div>
    </main>
  );
}

function SectionLabel({ data }: { data: { number: string; label: string } }) { return <span className="section-label">{data.number} / {data.label}</span>; }
