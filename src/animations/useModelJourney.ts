import { useEffect } from "react";

export function useModelJourney() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!window.matchMedia("(min-width: 901px)").matches) return;
    let observer: MutationObserver | undefined;
    let context: { revert: () => void; add: (callback: () => void) => void } | undefined;
    let cancelled = false;

    const initialize = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const setup = () => {
        const visual = document.querySelector<HTMLElement>(".experience-visual");
        if (!visual || visual.dataset.journeyReady) return false;
        visual.dataset.journeyReady = "true";

        context = gsap.context(() => {
          const measureGutter = () => {
            const section = document.querySelector<HTMLElement>(".portfolio-section");
            const label = section?.querySelector<HTMLElement>(".section-label");
            const content = section?.querySelector<HTMLElement>(":scope > div");
            if (!section || !label || !content) return null;
            const sectionRect = section.getBoundingClientRect();
            const left = Math.max(sectionRect.left, label.getBoundingClientRect().left);
            const right = content.getBoundingClientRect().left;
            return { center: (left + right) / 2, width: Math.max(0, right - left) };
          };
          const restingCenterX = () => visual.getBoundingClientRect().left + visual.offsetWidth / 2;

          gsap.fromTo(visual, { x: 0, scale: 1 }, {
            x: () => {
              const gutter = measureGutter();
              return gutter ? gutter.center - restingCenterX() : 0;
            },
            scale: () => {
              const gutter = measureGutter();
              return gutter ? Math.min(0.76, Math.max(0.2, (gutter.width - 24) / visual.offsetWidth)) : 0.76;
            },
            ease: "none",
            scrollTrigger: {
              trigger: "#about",
              start: "top bottom",
              end: "top 35%",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: ({ progress }) => visual.classList.toggle("is-past-hero", progress > 0.98),
            },
          });

          ScrollTrigger.create({
            trigger: "#about",
            start: "top top",
            endTrigger: "#contact",
            end: "bottom bottom",
            onUpdate: ({ progress }) => window.dispatchEvent(new CustomEvent("portfolio:model-rotation", { detail: progress * (reducedMotion ? 0 : 2) })),
          });

          let resizeFrame = 0;
          const onResize = () => {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
          };
          window.addEventListener("resize", onResize);
          ScrollTrigger.addEventListener("refresh", () => visual.classList.toggle("is-past-hero", window.scrollY > document.querySelector("#about")!.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.65));
          context?.add(() => {
            cancelAnimationFrame(resizeFrame);
            window.removeEventListener("resize", onResize);
          });
          ScrollTrigger.refresh();
        }, visual);
        return true;
      };

      if (!setup()) {
        observer = new MutationObserver(() => { if (setup()) observer?.disconnect(); });
        observer.observe(document.body, { childList: true, subtree: true });
      }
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
