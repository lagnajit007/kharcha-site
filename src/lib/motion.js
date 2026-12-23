import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initSmoothScroll } from "./smooth-scroll";
gsap.registerPlugin(ScrollTrigger);
function reveal() {
  gsap.utils
    .toArray("[data-reveal]")
    .forEach((el) =>
      gsap.from(el, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      }),
    );
}
function wordReveal() {
  gsap.from(".words span", {
    opacity: 0.25,
    stagger: 0.08,
    scrollTrigger: {
      trigger: ".words",
      start: "top 90%",
      end: "bottom 50%",
      scrub: true,
    },
  });
}
function parallax(el, i) {
  gsap.fromTo(
    el,
    { yPercent: -12 },
    {
      yPercent: 12 * (i % 2 ? 1 : -2),
      scrollTrigger: { trigger: ".scene", scrub: 0.6 },
    },
  );
}

function pinStory() {
  const el = document.querySelector("#how"),
    steps = el.querySelectorAll("li");
  const progress = { value: 0 };
  function update() {
    const step = Math.round(progress.value * 2);
    el.style.setProperty("--progress", progress.value);
    steps.forEach((s, i) => s.classList.toggle("current", i === step));
    if (el.dataset.step !== String(step)) {
      el.dataset.step = step;
      el.dispatchEvent(new CustomEvent("step", { detail: step }));
    }
  }
  update();
  gsap.to(progress, {
    value: 1,
    ease: "none",
    onUpdate: update,
    scrollTrigger: {
      trigger: el,
      pin: true,
      start: "center 54%",
      scrub: 0.6,
      end: "+=300%",
      anticipatePin: 1,
      snap: 0.5,
    },
  });
  return () => {
    delete el.dataset.step;
  };
}
function lineDraw() {
  gsap.from(".stepper", {
    "--line": 0,
    scrollTrigger: {
      trigger: ".stepper",
      start: "top 85%",
      end: "top 50%",
      scrub: true,
    },
  });
}
export function setup() {
  const mm = gsap.matchMedia(),
    home = document.querySelector(".hero");
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const destroy = initSmoothScroll();
    if (home) {
      gsap.utils.toArray(".scene .art").forEach((el, i) => {
        parallax(el, i);
      });
      reveal();
      wordReveal();
      lineDraw();
      const row = document.querySelector(".problem-row");
      if (row) {
        ScrollTrigger.create({
          trigger: row,
          start: "top 70%",
          onToggle: (self) => row.classList.toggle("after", self.isActive),
          end: "bottom top",
        });
      }
    }
    return destroy;
  });
  if (home)
    mm.add(
      "(prefers-reduced-motion: no-preference) and (min-width:961px) and (min-height:820px)",
      pinStory,
    );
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
