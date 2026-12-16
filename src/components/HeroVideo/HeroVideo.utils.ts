import { heroMedia } from "@/data/hero";

const motion = "(prefers-reduced-motion: reduce)";

function connection() {
  return (
    navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    }
  ).connection;
}

export function heroPlayback() {
  if (matchMedia(motion).matches || connection()?.saveData) return "poster";
  return matchMedia(heroMedia.mobileQuery).matches ? "mobile" : "desktop";
}

export function subscribeToHeroPlayback(update: () => void) {
  const targets = [
    matchMedia(motion),
    matchMedia(heroMedia.mobileQuery),
    connection(),
  ];
  targets.forEach((target) => target?.addEventListener("change", update));
  return () =>
    targets.forEach((target) => target?.removeEventListener("change", update));
}
