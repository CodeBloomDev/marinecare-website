import { Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { office, chatUrl, mailUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
import { ContactLinks } from "../ContactLinks/ContactLinks";

function ContactRow({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <div className="contactReveal" role="group" aria-label={label} tabIndex={0}>
      <span className="contactLabel">{label}</span>
      <div className="contactSlide">
        <Icon aria-hidden />
        <div className="contactValues">{children}</div>
      </div>
    </div>
  );
}

export function FooterContact() {
  return (
    <address className="footerContact">
      <ContactRow label={c.call} icon={Phone}>
        <ContactLinks values={office.phones} to={phoneUrl} />
      </ContactRow>
      <ContactRow label={c.chat} icon={MessageCircle}>
        <ContactLinks values={office.phones} to={chatUrl} />
      </ContactRow>
      <ContactRow label={c.email} icon={Mail}>
        <ContactLinks values={office.emails.slice(0, 1)} to={mailUrl} />
      </ContactRow>
    </address>
  );
}
