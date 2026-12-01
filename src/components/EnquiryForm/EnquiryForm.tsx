"use client";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
export function EnquiryForm() {
  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = Array.from(data.entries()).map(([key, value]) => `${key}: ${value}`).join("\n");
    window.location.href = `mailto:mail@marinecare-bd.com?subject=${encodeURIComponent("Marine survey enquiry")}&body=${encodeURIComponent(body)}`;
  }
  return <form onSubmit={send}><div className="form-grid">
    <label className="field">Service<select name="Service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.id}>{service.title}</option>)}<option>Other enquiry</option></select></label>
    <label className="field">Vessel / IMO number (if applicable)<input name="Vessel / IMO" /></label>
    <label className="field">Port / location<input name="Port / location" required /></label>
    <label className="field">Requested attendance date<input name="Requested attendance date" type="date" /></label>
    <label className="field">Your name<input name="Name" autoComplete="name" required /></label>
    <label className="field">Email address<input name="Email" type="email" autoComplete="email" required /></label>
    <label className="field">Phone number<input name="Phone" type="tel" autoComplete="tel" /></label>
    <label className="field">Company<input name="Company" autoComplete="organization" /></label>
    <label className="field full">How can we help?<textarea name="Details" required /></label>
  </div><p className="form-note">This opens an email draft in your email app. Please send the draft to complete your enquiry.</p><button className="button" type="submit">Prepare enquiry email <ArrowUpRight aria-hidden="true" size="1em" /></button></form>;
}
