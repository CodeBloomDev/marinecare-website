import { nothing, purposes, readChoice, type Purpose } from "./consent";
import {
  buildEvent,
  cleanReferrer,
  type EventName,
  type FieldsOf,
} from "./trackingEvents";
import { switchTag } from "./trackingSwitch";

// Public IDs from the host's settings. Without its ID, a purpose stays off.
const container = process.env.NEXT_PUBLIC_GTM_ID;
const ids: Record<Purpose, string | undefined> = {
  analytics: process.env.NEXT_PUBLIC_GA4_ID,
  advertising: process.env.NEXT_PUBLIC_META_PIXEL_ID,
};
// The page last counted for each purpose, so one visit to a page is one page view.
const counted: Partial<Record<Purpose, string>> = {};
let loaded = false;

// Tag Manager only reads consent commands sent as an arguments object.
const gtag: (...args: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
};

function setConsent(command: "default" | "update", choice = nothing) {
  const state = (granted: boolean) => (granted ? "granted" : "denied");
  gtag("consent", command, {
    analytics_storage: state(choice.analytics),
    ad_storage: state(choice.advertising),
    // Google's own advertising features are not approved.
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

function load() {
  loaded = true;
  setConsent("default");
  // Tags read the referrer by themselves, so the full address must not be there to read.
  const value = cleanReferrer(document.referrer, location.origin);
  Object.defineProperty(document, "referrer", { value, configurable: true });
  window.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=" + container;
  document.head.append(script);
}

export function track<Name extends EventName>(
  name: Name,
  fields: FieldsOf<Name>,
  only: readonly Purpose[] = purposes,
) {
  const choice = readChoice();
  for (const purpose of only) {
    const id = ids[purpose];
    if (!loaded || !id || !choice?.[purpose]) continue;
    // Tags also read the address bar. Tag Manager's preview needs its own query.
    if (!location.search.includes("gtm_debug="))
      history.replaceState(history.state, "", location.pathname);
    const { origin, pathname } = location;
    const { title, referrer } = document;
    const page = { origin, pathname, title, referrer };
    window.dataLayer?.push(buildEvent(purpose, id, name, fields, page));
  }
}

// Applies the saved choice to this page: on every page opened and after every change.
export function applyChoice() {
  const choice = readChoice() ?? nothing;
  const active = purposes.filter((purpose) => ids[purpose] && choice[purpose]);
  if (container && active.length && !loaded) load();
  if (loaded) setConsent("update", choice);
  for (const purpose of purposes) {
    const on = active.includes(purpose);
    switchTag(purpose, ids[purpose], on);
    if (!on) delete counted[purpose];
  }
  const fresh = active.filter((p) => counted[p] !== location.pathname);
  for (const purpose of fresh) counted[purpose] = location.pathname;
  track("page_view", {}, fresh);
}
