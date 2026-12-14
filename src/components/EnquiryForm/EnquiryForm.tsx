"use client";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import f from "@/data/form.json";
import { Fields } from "./Fields";
import { EnquiryType } from "../EnquiryType/EnquiryType";
const subscribe = () => () => {};
const client = () => window.location.search;
const server = () => null;
export function EnquiryForm() {
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [failed, setFailed] = useState(false);
  const [selection, setSurvey] = useState<boolean>();
  const search = useSyncExternalStore(subscribe, client, server);
  const enhanced = search !== null;
  const query = new URLSearchParams(search ?? "");
  const survey = selection ?? query.get("type") === "survey";
  const selectedService = query.get("service") ?? "";
  const status = useRef<HTMLParagraphElement>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    setBusy(true);
    setFailed(false);
    setMessage(f.sending);
    try {
      const r = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (r.status === 413) throw Error(f.hint);
      const result = await r.json();
      if (!r.ok) throw Error(result.message || f.failure);
      form.reset();
      setSurvey(false);
      setMessage(f.success);
    } catch (err) {
      setFailed(true);
      setMessage(
        err instanceof Error && err.name === "Error" ? err.message : f.failure,
      );
    } finally {
      setBusy(false);
      requestAnimationFrame(() => {
        status.current?.focus({ preventScroll: true });
        status.current?.scrollIntoView({ block: "nearest" });
      });
    }
  }
  return (
    <form
      action="/api/contact"
      method="post"
      encType="multipart/form-data"
      onSubmit={submit}
    >
      <iframe src="/api/contact?check=1" title={f.security} hidden />
      <EnquiryType changed={setSurvey} survey={survey} />
      <label className="trap" aria-hidden>
        {f.trap}
        <input tabIndex={-1} autoComplete="off" name="website" />
      </label>
      <p>{f.required}</p>
      <Fields />
      {(!enhanced || survey) && (
        <div className="surveyFields">
          {!enhanced && <p>{f.surveyNote}</p>}
          <Fields
            key={selectedService}
            survey
            optional={!enhanced}
            selectedService={selectedService}
          />
        </div>
      )}
      <label className="consent">
        <input required type="checkbox" name="consent" value="yes" />{" "}
        {f.consent} <Link href="/terms/">{f.terms}</Link> {f.and}{" "}
        <Link href="/privacy/">{f.privacy}</Link>. *
      </label>
      <button className="button" disabled={busy}>
        {busy ? f.sending : f.send}
      </button>
      <p
        className="status"
        role="status"
        aria-live="polite"
        tabIndex={-1}
        ref={status}
      >
        {message} {failed && <a href={"mailto:" + f.email}>{f.email}</a>}
      </p>
    </form>
  );
}
