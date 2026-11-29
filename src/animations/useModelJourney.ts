import { useEffect } from "react";

export function useModelJourney() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !window.matchMedia("(min-width: 901px)").matches) return;
    let observer: MutationObserver | undefined;
    let context: { revert: () => void; add: (callback: () => void) => void } | undefined;
    let cancelled = false;
    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      context = gsap.context(() => {
      const setup = () => {
        const visual = document.querySelector<HTMLElement>(".experience-visual");
        const hero = document.querySelector<HTMLElement>(".hero");
        if (!visual || !hero || visual.dataset.journeyReady) return false;
        visual.dataset.journeyReady = "true";
        context?.add(() => {
          const measureGutter = () => {
            const section = document.querySelector<HTMLElement>(".portfolio-section");
            const label = section?.querySelector<HTMLElement>(".section-label");
            const content = section?.querySelector<HTMLElement>(":scope > div");
            if (!section || !label || !content) return null;
            const sectionRect = section.getBoundingClientRect();
            const contentRect = content.getBoundingClientRect();
            const left = Math.max(sectionRect.left, label.getBoundingClientRect().left);
            const right = contentRect.left;
            return { center: (left + right) / 2, width: Math.max(0, right - left) };
          };
          const restingCenterX = () => {
            const style = getComputedStyle(visual);
            const width = visual.offsetWidth;
            return window.innerWidth - parseFloat(style.right) - width / 2;
          };
          // Keep the hero placement through the first page; move and shrink into the left gutter while entering About.
          gsap.fromTo(visual, { x: 0, scale: 1 }, {
            x: () => {
              const gutter = measureGutter();
              return gutter ? gutter.center - restingCenterX() : 0;
            },
            scale: () => {
              const gutter = measureGutter();
              const visualWidth = visual.offsetWidth;
              // Fit the model into the clear gutter beside the About copy.
              return gutter ? Math.min(0.76, Math.max(0.2, (gutter.width - 24) / visualWidth)) : 0.76;
            },
            ease: "none",
            scrollTrigger: { trigger: "#about", start: "top 92%", end: "top 68%", scrub: 0.35, invalidateOnRefresh: true, onUpdate: ({ progress }) => visual.classList.toggle("is-past-hero", progress > 0.98) },
          });
          // Once parked beside About, keep position and size fixed; rotate more as the remaining sections scroll by.
          ScrollTrigger.create({ trigger: "#about", start: "top top", endTrigger: "#contact", end: "bottom bottom", onUpdate: ({ progress }) => window.dispatchEvent(new CustomEvent("portfolio:model-rotation", { detail: progress * 2 })) });
          ScrollTrigger.create({
            trigger: "#contact",
            start: "top bottom",
            end: "bottom bottom",
            onUpdate: ({ progress, isActive }) => {
              gsap.set(visual, { y: window.innerHeight * 0.1 * progress });
              visual.classList.toggle("is-contact", isActive);
            },
            onLeaveBack: () => {
              gsap.set(visual, { y: 0 });
              visual.classList.remove("is-contact");
            },
          });
          let resizeFrame = 0;
          const onResize = () => {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
          };
          window.addEventListener("resize", onResize);
          context?.add(() => {
            cancelAnimationFrame(resizeFrame);
            window.removeEventListener("resize", onResize);
          });
          ScrollTrigger.refresh();
        });
        return true;
      };
      if (!setup()) {
        observer = new MutationObserver(() => { if (setup()) observer?.disconnect(); });
        observer.observe(document.body, { childList: true, subtree: true });
      }
      });
    };
    const idleId = window.setTimeout(initialize, 1100);
    return () => {
      cancelled = true;
      window.clearTimeout(idleId);
      observer?.disconnect();
      context?.revert();
    };
  }, []);
}
