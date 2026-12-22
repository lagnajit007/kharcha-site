import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function initSmoothScroll() {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  const tick = (t) => lenis.raf(t * 1000);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  function anchor(event) {
    const a = event.target.closest("a[href]");
    if (
      !a?.hash ||
      a.pathname !== location.pathname ||
      a.origin !== location.origin ||
      event.ctrlKey ||
      event.metaKey ||
      event.defaultPrevented
    )
      return;
    const el = document.getElementById(a.hash.slice(1));
    if (!el) return;
    event.preventDefault();
    history.pushState(null, "", a.hash);
    el.tabIndex = -1;
    el.focus({ preventScroll: true });
    lenis.scrollTo(el, { offset: -96 });
  }
  document.addEventListener("click", anchor);
  return () => {
    document.removeEventListener("click", anchor);
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
