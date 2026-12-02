import { useEffect } from "react";

function SmoothScroll() {
  useEffect(() => {
    const motionAllowed = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!motionAllowed || !finePointer) return undefined;

    let cancelled = false;
    let dispose = () => {};
    let idleHandle;
    let fallbackTimer;
    const initialize = async () => {
      const [lenisModule, gsapModule, scrollTriggerModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return undefined;
      const Lenis = lenisModule.default;
      const gsap = gsapModule.gsap || gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 0.9,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const updateScroll = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(updateScroll);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(updateScroll);
        lenis.destroy();
      };
    };
    const start = () => {
      initialize()
        .then((cleanup) => {
          if (typeof cleanup !== "function") return;
          if (cancelled) cleanup();
          else dispose = cleanup;
        })
        .catch((error) => console.warn("Smooth scrolling unavailable", error));
    };
    if ("requestIdleCallback" in window) {
      idleHandle = window.requestIdleCallback(start, { timeout: 1500 });
    } else {
      fallbackTimer = window.setTimeout(start, 700);
    }

    return () => {
      cancelled = true;
      if (idleHandle) window.cancelIdleCallback(idleHandle);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
      dispose();
    };
  }, []);

  return null;
}

export default SmoothScroll;
