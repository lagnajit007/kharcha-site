import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initSmoothScroll } from "./smooth-scroll";

gsap.registerPlugin(ScrollTrigger);

function navProgress() {
  const pill = document.querySelector(".navpill");
  if (!pill) return;
  gsap.fromTo(
    pill,
    { "--scroll-p": 0 },
    {
      "--scroll-p": 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: 0,
        end: "max",
        scrub: 0.2,
      },
    },
  );
}

function revealHeadings() {
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.from(el, {
      y: 22,
      opacity: 0,
      duration: 0.65,
      ease: "power3.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        once: true,
      },
    });
  });
}

function groupStagger(parentSelector, itemSelector, opts = {}) {
  const parent = document.querySelector(parentSelector);
  if (!parent) return;
  const items = parent.querySelectorAll(itemSelector);
  if (!items.length) return;
  gsap.from(items, {
    y: opts.y ?? 26,
    x: opts.x ?? 0,
    scale: opts.scale ?? 1,
    opacity: 0,
    duration: opts.duration ?? 0.65,
    stagger: opts.stagger ?? 0.075,
    ease: "power3.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger: parent,
      start: opts.start ?? "top 84%",
      once: true,
    },
  });
}

function heroDepth() {
  const scene = document.querySelector(".scene");
  if (!scene) return;

  gsap.utils.toArray(".scene .art").forEach((el, i) => {
    gsap.fromTo(
      el,
      { yPercent: -10 },
      {
        yPercent: 14 * (i % 2 ? 1 : -1.6),
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  });

  const back = scene.querySelector(".phone-back");
  const front = scene.querySelector(".phone-front");
  if (back) {
    gsap.to(back, {
      y: -26,
      ease: "none",
      scrollTrigger: {
        trigger: scene,
        start: "top 75%",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  }
  if (front) {
    gsap.to(front, {
      y: -52,
      ease: "none",
      scrollTrigger: {
        trigger: scene,
        start: "top 75%",
        end: "bottom top",
        scrub: 0.6,
      },
    });
  }
}

function problemScrub() {
  const words = document.querySelector(".words");
  if (words) {
    const spans = words.querySelectorAll("span");
    if (spans.length) {
      gsap.from(spans, {
        opacity: 0.28,
        stagger: 0.08,
        ease: "none",
        scrollTrigger: {
          trigger: words,
          start: "top 88%",
          end: "bottom 52%",
          scrub: 0.4,
        },
      });
    }
  }

  const art = document.querySelector(".challenge-art");
  if (art) {
    gsap.fromTo(
      art,
      { yPercent: -8, scale: 0.96 },
      {
        yPercent: 10,
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".challenge",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }
}

function connectScroll() {
  const orbit = document.querySelector(".connect-orbit");
  if (!orbit) return;

  gsap.from(orbit, {
    scale: 0.94,
    opacity: 0,
    duration: 0.75,
    ease: "power3.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger: orbit,
      start: "top 82%",
      once: true,
    },
  });

  const outerRing = orbit.querySelector(".orbit-ring.outer");
  const innerRing = orbit.querySelector(".orbit-ring.inner");
  if (outerRing) {
    gsap.fromTo(
      outerRing,
      { scale: 0.96 },
      {
        scale: 1.03,
        ease: "none",
        scrollTrigger: {
          trigger: orbit,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }
  if (innerRing) {
    gsap.fromTo(
      innerRing,
      { scale: 1.04 },
      {
        scale: 0.96,
        ease: "none",
        scrollTrigger: {
          trigger: orbit,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }
}

function ctaBannerReveal() {
  const banner = document.querySelector(".cta-banner");
  if (!banner) return;

  gsap.from(banner, {
    y: 28,
    scale: 0.985,
    opacity: 0,
    duration: 0.7,
    ease: "power3.out",
    clearProps: "transform,opacity",
    scrollTrigger: {
      trigger: banner,
      start: "top 86%",
      once: true,
    },
  });

  const phone = banner.querySelector(".cta-banner-phone");
  if (phone) {
    gsap.fromTo(
      phone,
      { y: 28 },
      {
        y: -10,
        ease: "none",
        scrollTrigger: {
          trigger: banner,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }
}

function desktopChoreography() {
  groupStagger(".features-stage .feature-col.left", ".feature-pill-card", {
    x: -18,
    y: 16,
    stagger: 0.08,
  });
  groupStagger(".features-stage .feature-col.right", ".feature-pill-card", {
    x: 18,
    y: 16,
    stagger: 0.08,
  });

  const featurePhone = document.querySelector(".feature-center-phone");
  if (featurePhone) {
    gsap.fromTo(
      featurePhone,
      { y: 26 },
      {
        y: -18,
        ease: "none",
        scrollTrigger: {
          trigger: "#features",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }

  const planPhone = document.querySelector(".plan-phone");
  if (planPhone) {
    gsap.fromTo(
      planPhone,
      { y: 40 },
      {
        y: -14,
        ease: "none",
        scrollTrigger: {
          trigger: "#plan",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      },
    );
  }
}

function mobileChoreography() {
  groupStagger(".features-stage .feature-col.left", ".feature-pill-card", {
    y: 20,
    stagger: 0.06,
  });
  groupStagger(".features-stage .feature-col.right", ".feature-pill-card", {
    y: 20,
    stagger: 0.06,
  });
}

export function setup() {
  const mm = gsap.matchMedia();
  const home = Boolean(document.querySelector(".hero"));

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const destroy = initSmoothScroll();
    navProgress();

    if (home) {
      revealHeadings();
      heroDepth();
      problemScrub();
      groupStagger(".benefits-grid", ".benefit-card", {
        y: 28,
        stagger: 0.08,
      });
      groupStagger(".highlights-grid", ".highlight-card", {
        y: 30,
        scale: 0.98,
        stagger: 0.09,
      });
      connectScroll();
      groupStagger(
        ".faq-center > [data-orientation='vertical']",
        "[data-orientation='vertical']",
        {
          y: 16,
          stagger: 0.045,
          duration: 0.55,
        },
      );
      groupStagger(".stepper", ".step-card", {
        y: 24,
        stagger: 0.065,
      });
      ctaBannerReveal();
    }

    return destroy;
  });

  if (home) {
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width: 1025px)",
      desktopChoreography,
    );
    mm.add(
      "(prefers-reduced-motion: no-preference) and (max-width: 1024px)",
      mobileChoreography,
    );
  }

  let live = true;
  const refresh = () => {
    if (live) ScrollTrigger.refresh();
  };
  document.fonts.ready.then(refresh);
  window.addEventListener("load", refresh);
  window.addEventListener("pageshow", refresh);

  return () => {
    live = false;
    window.removeEventListener("load", refresh);
    window.removeEventListener("pageshow", refresh);
    mm.revert();
  };
}
