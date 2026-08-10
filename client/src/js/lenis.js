import Lenis from "lenis";

export function initLenis() {
  const lenis = new Lenis({
    duration: 1.15,
    smoothWheel: true,
    lerp: 0.08,
  });

  let rafId = null;

  const raf = (time) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };

  rafId = requestAnimationFrame(raf);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();
      lenis.scrollTo(target, { offset: 0 });
    });
  });

  return lenis;
}