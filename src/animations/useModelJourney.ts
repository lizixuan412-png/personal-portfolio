import { useEffect } from "react";

export function useModelJourney() {
  useEffect(() => {
    if (!window.matchMedia("(min-width: 901px)").matches) return;

    let observer: MutationObserver | undefined;
    let frame = 0;
    let dispose: (() => void) | undefined;
    let cancelled = false;

    const setup = () => {
      const visual = document.querySelector<HTMLElement>(".experience-visual");
      const about = document.querySelector<HTMLElement>("#about");
      if (!visual || !about || visual.dataset.journeyReady) return false;
      visual.dataset.journeyReady = "true";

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

      const update = () => {
        frame = 0;
        const aboutTop = about.getBoundingClientRect().top + window.scrollY;
        const transitionStart = Math.max(0, aboutTop - window.innerHeight);
        const transitionEnd = aboutTop - window.innerHeight * 0.35;
        const progress = Math.min(1, Math.max(0, (window.scrollY - transitionStart) / Math.max(1, transitionEnd - transitionStart)));
        const gutter = measureGutter();
        const style = getComputedStyle(visual);
        const width = visual.offsetWidth;
        const right = Number.parseFloat(style.right) || 0;
        const startCenter = window.innerWidth - right - width / 2;
        const targetScale = gutter ? Math.min(0.76, Math.max(0.2, (gutter.width - 24) / width)) : 0.3;
        const targetCenter = gutter?.center ?? window.innerWidth * 0.2;
        const translateX = (targetCenter - startCenter) * progress;
        const scale = 1 - (1 - targetScale) * progress;
        visual.style.transform = `translate3d(${translateX}px, 0, 0) scale(${scale})`;
        visual.classList.toggle("is-past-hero", progress >= 0.98);

        const contact = document.querySelector<HTMLElement>("#contact");
        const journeyLength = contact ? contact.offsetTop + contact.offsetHeight - aboutTop : window.innerHeight * 5;
        const rotationProgress = Math.min(1, Math.max(0, (window.scrollY - aboutTop) / Math.max(1, journeyLength)));
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.dispatchEvent(new CustomEvent("portfolio:model-rotation", { detail: rotationProgress * (reducedMotion ? 0 : 2) }));
      };
      const scheduleUpdate = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate);
      update();
      dispose = () => {
        window.removeEventListener("scroll", scheduleUpdate);
        window.removeEventListener("resize", scheduleUpdate);
        cancelAnimationFrame(frame);
        visual.style.removeProperty("transform");
        delete visual.dataset.journeyReady;
      };
      return true;
    };

    const idleId = window.setTimeout(() => {
      if (cancelled) return;
      if (!setup()) {
        observer = new MutationObserver(() => { if (setup()) observer?.disconnect(); });
        observer.observe(document.body, { childList: true, subtree: true });
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(idleId);
      observer?.disconnect();
      dispose?.();
    };
  }, []);
}
