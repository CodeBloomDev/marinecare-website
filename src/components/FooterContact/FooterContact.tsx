import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { office, chatUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";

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
        {office.phones.map((number) => (
          <a key={number} href={phoneUrl(number)}>
            {number}
          </a>
        ))}
      </ContactRow>
      <ContactRow label={c.chat} icon={MessageCircle}>
        {office.phones.map((number) => (
          <a key={number} href={chatUrl(number)}>
            {number}
          </a>
        ))}
      </ContactRow>
      <ContactRow label={c.email} icon={Mail}>
        <a href={"mailto:" + office.emails[0]}>{office.emails[0]}</a>
      </ContactRow>
      <div className="footerAddress">
        <MapPin aria-hidden />
        <span>{office.address}</span>
      </div>
    </address>
  );
}
