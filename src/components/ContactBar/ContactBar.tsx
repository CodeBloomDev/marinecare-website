import { Mail, MessageCircle, Phone, SquarePen } from "lucide-react";
import { office, chatUrl, mailUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
import { href } from "@/data/pages";
export function ContactBar() {
  const phone = office.phones[0];
  return (
    <nav className="contactBar" aria-label={c.urgent}>
      <a href={phoneUrl(phone)} aria-label={c.call + " " + phone}>
        <Phone aria-hidden />
        {c.call}
      </a>
      <a href={chatUrl(phone)}>
        <MessageCircle aria-hidden />
        {c.chat}
      </a>
      <a href={mailUrl(office.emails[0])}>
        <Mail aria-hidden />
        {c.email}
      </a>
      {/* Plain link: Link ignores a tap when this address is already open. */}
      <a href={href("contact") + "#contact-form"}>
        <SquarePen aria-hidden />
        {c.contactForm}
      </a>
    </nav>
  );
}
