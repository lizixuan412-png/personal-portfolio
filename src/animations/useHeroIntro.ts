import { useEffect } from "react";

export function useHeroIntro() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let cancelled = false;
    let context: { revert: () => void } | undefined;
    const loadAnimation = async () => {
      const { gsap } = await import("gsap");
      if (cancelled) return;
      context = gsap.context(() => {
        gsap.fromTo(".hero-copy > *", { y: 22, autoAlpha: 0 }, {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "all",
        });
        gsap.fromTo(".scroll-cue, .hero-footnote", { autoAlpha: 0 }, {
          autoAlpha: 1,
          duration: 0.6,
          delay: 1.1,
          clearProps: "all",
        });
      });
    };
    const idleId = window.setTimeout(loadAnimation, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(idleId);
      context?.revert();
    };
  }, []);
}
