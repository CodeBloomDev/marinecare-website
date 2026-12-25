import type { Purpose } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    google_tag_manager?: unknown;
    fbq?: (...args: unknown[]) => void;
    [disable: `ga-disable-${string}`]: boolean;
  }
}

const cookies: Record<Purpose, RegExp> = {
  analytics: /^_g(a|id|at)/,
  advertising: /^_(fb|gcl)/,
};

// A cookie is only removed with the domain it was set on, so every level is tried.
function clearCookies(purpose: Purpose) {
  const host = location.hostname.split(".");
  const domains = host.map((_, i) => "; Domain=" + host.slice(i).join("."));
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!cookies[purpose].test(name)) continue;
    for (const domain of ["", ...domains])
      document.cookie = name + "=; Max-Age=0; Path=/" + domain;
  }
}

// Events queued while Tag Manager is still loading would otherwise go out after a withdrawal.
function clearQueue(purpose: Purpose) {
  const queue = window.dataLayer;
  if (!queue || window.google_tag_manager) return;
  const others = queue.filter(
    (item) => !(item as { event?: string }).event?.startsWith(purpose + "_"),
  );
  queue.splice(0, queue.length, ...others);
}

// Google's and Meta's own switches silence a tag that is already on the page.
export function switchTag(
  purpose: Purpose,
  id: string | undefined,
  on: boolean,
) {
  if (purpose === "analytics") window[`ga-disable-${id}`] = !on;
  else window.fbq?.("consent", on ? "grant" : "revoke");
  if (on) return;
  clearQueue(purpose);
  clearCookies(purpose);
}
