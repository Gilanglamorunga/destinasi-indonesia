import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initAnimations() {

    // Animasi Judul Destination
    gsap.from(".section-header", {

        y: 60,

        opacity: 0,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".destination",

            start: "top 75%",

            toggleActions: "play none none none"

        }

    });

    // Animasi Card
    gsap.from(".destination-card", {

        y: 80,

        opacity: 0,

        duration: .8,

        stagger: .2,

        ease: "power3.out",

        scrollTrigger: {

            trigger: ".destination-grid",

            start: "top 80%",

            toggleActions: "play none none none"

        }

    });

    /* ==========================================
   GALLERY HEADER
========================================== */

gsap.from(".gallery .section-header", {

    y: 80,

    opacity: 0,

    duration: 1,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".gallery",

        start: "top 75%",

        toggleActions: "play none none none"

    }

});

/* ==========================================
   GALLERY ITEMS
========================================== */

gsap.from(".gallery-item", {

    y: 100,

    opacity: 0,

    duration: 1,

    stagger: 0.18,

    ease: "power3.out",

    scrollTrigger: {

        trigger: ".gallery-grid",

        start: "top 80%",

        toggleActions: "play none none none"

    }

});
/* ==========================================
   CULTURE SECTION
========================================== */

gsap.utils.toArray(".culture-item").forEach((item) => {

    const image = item.querySelector(".culture-image");
    const content = item.querySelector(".culture-content");

    const reverse = item.classList.contains("reverse");

    gsap.from(image, {

        x: reverse ? 100 : -100,

        opacity: 0,

        duration: 1,

        ease: "power3.out",

        scrollTrigger: {

            trigger: item,

            start: "top 80%",

            toggleActions: "play none none none"

        }

    });

    gsap.from(content, {

        x: reverse ? -100 : 100,

        opacity: 0,

        duration: 1,

        delay: .2,

        ease: "power3.out",

        scrollTrigger: {

            trigger: item,

            start: "top 80%",

            toggleActions: "play none none none"

        }

    });

});
}