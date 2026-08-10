import gsap from "gsap";

export function initHero(lenis) {
  const hero = document.querySelector(".hero");
  const heroVideo = document.querySelector(".hero-video");
  const heroContent = document.querySelector(".hero-content");
  const scrollIndicator = document.querySelector(".scroll-indicator");
  const scrollTarget = document.querySelector("[data-scroll-target]");

  if (!hero || !heroVideo || !heroContent || !scrollIndicator) {
    return;
  }

  const heroElements = [
    hero.querySelector(".hero-subtitle"),
    hero.querySelector("h1"),
    hero.querySelector("p"),
    hero.querySelector(".hero-buttons"),
  ].filter(Boolean);

  gsap.from(".hero-subtitle", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  ease: "power3.out",
});

gsap.from(".hero h1", {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.2,
  ease: "power3.out",
});

gsap.from(".hero p", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.4,
  ease: "power3.out",
});

gsap.from(".hero-buttons", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  delay: 0.6,
  ease: "power3.out",
});

  const animateParallax = (event) => {
    const { clientX, clientY } = event;
    const x = (clientX / window.innerWidth - 0.5) * 24;
    const y = (clientY / window.innerHeight - 0.5) * 18;

    gsap.to(heroVideo, {
      x: x * 1.25,
      y: y * 1.25,
      scale: 1.08,
      duration: 0.7,
      ease: "power2.out",
    });

    gsap.to(heroContent, {
      x: x * 0.4,
      y: y * 0.3,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  hero.addEventListener("mousemove", animateParallax);
  hero.addEventListener("mouseleave", () => {
    gsap.to(heroVideo, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "power2.out",
    });

    gsap.to(heroContent, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
    });
  });

  const goToNextSection = () => {
    const targetSelector = scrollTarget?.dataset.scrollTarget || "#destination";
    const target = document.querySelector(targetSelector);

    if (target && lenis) {
      lenis.scrollTo(target, { offset: 0 });
    }
  };

  scrollIndicator.addEventListener("click", goToNextSection);
  scrollTarget?.addEventListener("click", goToNextSection);
}