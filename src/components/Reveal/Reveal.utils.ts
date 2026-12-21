import { motion, targets } from "./Reveal.constants";

// Each item below the screen gets a paused animation, which hides it until it
// arrives. Nothing is hidden by CSS, so the page is complete without JavaScript.
export function revealOnScroll(root: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const waiting = new Map<Element, Animation>();
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }, i) => {
          const animation = waiting.get(target);
          animation?.effect?.updateTiming({ delay: i * motion.stagger });
          animation?.play();
          waiting.delete(target);
          observer.unobserve(target);
        });
    },
    { rootMargin: motion.margin },
  );
  for (const item of root.querySelectorAll(targets)) {
    const nested = item.parentElement?.closest(targets);
    if (nested || item.querySelector(".portChart")) continue;
    if (item.getBoundingClientRect().top < innerHeight) continue;
    const animation = item.animate(motion.keyframes, {
      duration: motion.duration,
      easing: motion.easing,
      fill: "backwards",
    });
    animation.pause();
    waiting.set(item, animation);
    observer.observe(item);
  }
  const showAll = () => {
    observer.disconnect();
    waiting.forEach((animation) => animation.cancel());
    waiting.clear();
  };
  addEventListener("beforeprint", showAll);
  return () => {
    removeEventListener("beforeprint", showAll);
    showAll();
  };
}
