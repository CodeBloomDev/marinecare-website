"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import f from "@/data/form.json";
import { Fields } from "./Fields";
export function EnquiryForm() {
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [failed, setFailed] = useState(false);
  const [survey, setSurvey] = useState(false);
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
      requestAnimationFrame(() => status.current?.focus());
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
      <label>
        {f.kind}
        <select
          name="kind"
          defaultValue="contact"
          onChange={(e) => setSurvey(e.target.value === "instruction")}
        >
          <option value="contact">{f.general}</option>
          <option value="instruction">{f.surveyRequest}</option>
        </select>
      </label>
      <label className="trap" aria-hidden>
        {f.trap}
        <input tabIndex={-1} autoComplete="off" name="website" />
      </label>
      <p>{f.required}</p>
      <Fields />
      {survey && <Fields survey />}
      <noscript>
        <details>
          <summary>{f.surveyDetails}</summary>
          <Fields survey optional />
        </details>
      </noscript>
      <label className="consent">
        <input required type="checkbox" name="consent" value="yes" />{" "}
        {f.consent} <Link href="/terms/">{f.terms}</Link> {f.and}{" "}
        <Link href="/privacy/">{f.privacy}</Link>.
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
