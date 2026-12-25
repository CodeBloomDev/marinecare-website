import test from "node:test";
import assert from "node:assert/strict";
import { office, chatUrl, mailUrl, phoneUrl } from "../src/data/office.ts";
import {
  buildEvent,
  cleanReferrer,
  contactMethod,
} from "../src/lib/trackingEvents.ts";

const origin = "https://marinecare-bd.com";
const page = {
  origin,
  pathname: "/contact/",
  title: "Contact us",
  referrer: "https://mail.example/inbox/42?token=secret#x",
};

test("contact links report the method, never the number or address", () => {
  const phones = [...office.phones, ...office.landlines];
  for (const n of phones) assert.equal(contactMethod(phoneUrl(n)), "phone");
  for (const n of office.phones)
    assert.equal(contactMethod(chatUrl(n)), "whatsapp");
  for (const a of office.emails)
    assert.equal(contactMethod(mailUrl(a)), "email");
  for (const other of [origin + "/contact/", "https://example.com/tel:1", ""])
    assert.equal(contactMethod(other), undefined);
});

test("referrers lose their query, fragment and, for other sites, their path", () => {
  assert.equal(cleanReferrer(page.referrer, origin), "https://mail.example/");
  assert.equal(
    cleanReferrer(origin + "/contact/?type=survey#contact-form", origin),
    origin + "/contact/",
  );
  for (const none of ["", "about:blank", "android-app://com.example"])
    assert.equal(cleanReferrer(none, origin), "");
});

test("an event holds the approved fields and only its own purpose's ID", () => {
  const common = {
    page_location: origin + "/contact/",
    page_referrer: "https://mail.example/",
    page_title: "Contact us",
  };
  assert.deepEqual(buildEvent("analytics", "G-1", "page_view", {}, page), {
    event: "analytics_page_view",
    ga4_id: "G-1",
    ...common,
  });
  const method = "phone";
  assert.deepEqual(
    buildEvent("advertising", "9", "contact_click", { method }, page),
    {
      event: "advertising_contact_click",
      meta_pixel_id: "9",
      ...common,
      method,
    },
  );
});
