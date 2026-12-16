import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { office, chatUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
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
      <Link className="contactButton" href="/contact/">
        <Phone aria-hidden />
        {c.contactUs}
      </Link>
    </nav>
  );
}
