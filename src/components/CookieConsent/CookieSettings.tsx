"use client";
import { cookies as c } from "@/data/cookies";
import { openPreferences } from "./CookieConsent.store";

export function CookieSettings({ label = c.settings }) {
  return (
    <button type="button" className="cookieSettings" onClick={openPreferences}>
      {label}
    </button>
  );
}
