import type { Purpose } from "./consent";

// The only events and fields that may leave the site. Add one only after the client approves it.
type Fields = {
  page_view: Record<never, never>;
  contact_click: { method: ContactMethod };
};
export type EventName = keyof Fields;
export type FieldsOf<Name extends EventName> = Fields[Name];

const contactLinks = {
  "tel:": "phone",
  "mailto:": "email",
  "https://wa.me/": "whatsapp",
} as const;
type ContactMethod = (typeof contactLinks)[keyof typeof contactLinks];

// Says how the visitor made contact, never the number or address.
export function contactMethod(href: string): ContactMethod | undefined {
  return Object.entries(contactLinks).find(([start]) =>
    href.startsWith(start),
  )?.[1];
}

// Our own pages keep their path. Other sites are cut down to their domain.
export function cleanReferrer(referrer: string, origin: string) {
  if (!/^https?:/.test(referrer)) return "";
  const from = new URL(referrer);
  return from.origin + (from.origin === origin ? from.pathname : "/");
}

const idField = { analytics: "ga4_id", advertising: "meta_pixel_id" } as const;

// Each purpose has its own event names, so a tag in Tag Manager cannot answer to the wrong one.
export function buildEvent<Name extends EventName>(
  purpose: Purpose,
  id: string,
  name: Name,
  fields: FieldsOf<Name>,
  page: { origin: string; pathname: string; title: string; referrer: string },
) {
  return {
    event: purpose + "_" + name,
    [idField[purpose]]: id,
    page_location: page.origin + page.pathname,
    page_referrer: cleanReferrer(page.referrer, page.origin),
    page_title: page.title,
    ...fields,
  };
}
