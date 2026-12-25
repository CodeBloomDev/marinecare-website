import { flushSync } from "react-dom";

// Runs a change so that the photo grows out of, or shrinks back into, its thumbnail.
export function morph(change: () => void) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("startViewTransition" in document)) flushSync(change);
  else document.startViewTransition(() => flushSync(change));
}

// True for a click on the backdrop, which includes the empty space beside a large photo.
export function onBackdrop(target: Element, clientX: number, clientY: number) {
  if (target.closest("button, h3, p, figcaption")) return false;
  // Photos ignore the pointer (base.css), so a click on one lands on its figure.
  const photo = target.querySelector<HTMLImageElement>(":scope > img");
  if (!photo) return true;
  const { naturalWidth, naturalHeight } = photo;
  const { x, y, width, height } = photo.getBoundingClientRect();
  const scale = Math.min(width / naturalWidth, height / naturalHeight);
  const across = Math.abs(clientX - x - width / 2);
  const down = Math.abs(clientY - y - height / 2);
  return (
    across > (naturalWidth * scale) / 2 || down > (naturalHeight * scale) / 2
  );
}
