"use client";
import { X } from "lucide-react";
import { useId, useState, useSyncExternalStore } from "react";
import { cookies as c } from "@/data/cookies";
import { everything, nothing, readChoice } from "@/lib/consent";
import { NavLinks } from "../Links/Links";
import {
  close,
  getView,
  openPreferences,
  save,
  subscribe,
} from "./CookieConsent.store";
import { CookieSwitches } from "./CookieSwitches";

// Unknown while the page is built, so the banner is never part of the static page.
const unknown = () => "closed" as const;

export function CookieConsent() {
  const view = useSyncExternalStore(subscribe, getView, unknown);
  return view === "closed" ? null : (
    <Panel key={view} managing={view === "preferences"} />
  );
}

function Panel({ managing }: { managing: boolean }) {
  const title = useId();
  const [choice, setChoice] = useState(() => readChoice() ?? nothing);
  return (
    <section
      className="cookiePanel"
      aria-labelledby={title}
      onKeyDown={({ key }) => key === "Escape" && close()}
    >
      <div className="wrap">
        <div className="cookieText">
          <h2 id={title}>{c.title}</h2>
          <p>
            {c.text} <NavLinks items={["privacy"]} />
          </p>
        </div>
        {managing && <CookieSwitches choice={choice} onChange={setChoice} />}
        <div className="cookieActions">
          <button className="button" onClick={() => save(everything)}>
            {c.accept}
          </button>
          <button className="button" onClick={() => save(nothing)}>
            {c.reject}
          </button>
          {managing ? (
            // The second click of a double click on "Manage Preferences" lands here.
            <button
              className="button buttonOutline"
              onClick={({ detail }) => detail < 2 && save(choice)}
            >
              {c.save}
            </button>
          ) : (
            <button className="button buttonOutline" onClick={openPreferences}>
              {c.manage}
            </button>
          )}
        </div>
        <button className="cookieClose" aria-label={c.close} onClick={close}>
          <X aria-hidden />
        </button>
      </div>
    </section>
  );
}
