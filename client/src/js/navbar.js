export function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  if (!navbar) return;

  const setMenuState = (isOpen) => {
    if (navMenu) navMenu.classList.toggle("open", isOpen);
    if (navToggle) {
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    }
    document.body.classList.toggle("menu-open", isOpen);
  };

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${activeId}`) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu?.classList.contains("open");
      setMenuState(!isOpen);
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  const mobileAdminBtn = document.querySelector("#open-admin-trigger-mobile");
  if (mobileAdminBtn) {
    mobileAdminBtn.addEventListener("click", () => setMenuState(false));
  }
 
  // Scroll Progress Bar & Navbar Scrolled state
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

  });

  // Scroll Spy: Highlight active nav link on scroll
  const sections = Array.from(navLinks)
    .map((link) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        return document.querySelector(targetId);
      }
      return null;
    })
    .filter(Boolean);

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px",
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        if (id) {
          setActiveLink(id);
        }
      }
    });
  }, observerOptions);

  sections.forEach((section) => observer.observe(section));

  // Ensure the navbar state is correct on load.
  window.dispatchEvent(new Event("scroll"));
}