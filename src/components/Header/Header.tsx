import Link from "next/link";
import { Phone, MapPin, MessageCircle, Menu } from "lucide-react";
import Image from "next/image";
import { office, chatUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
import { Action, NavLinks } from "../Links/Links";
const primary = ["about", "services", "surveyors", "credentials"];
export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <div className="stickyHead">
        <div className="utility">
          <div className="wrap">
            <span>
              <MapPin />
              {c.location}
            </span>
            <a href={phoneUrl(office.phones[0])}>
              <Phone />
              {c.urgent} · {office.phones[0]}
            </a>
            <a className="secondPhone" href={phoneUrl(office.phones[1])}>
              <Phone />
              {office.phones[1]}
            </a>
            <a href={chatUrl(office.phones[0])}>
              <MessageCircle />
              {c.chat}
            </a>
          </div>
        </div>
        <header>
          <div className="wrap mast">
            <Link href="/">
              <Image
                src="/logo-blue.svg"
                alt={c.brand}
                width={184}
                height={34}
                priority
              />
            </Link>
            <nav className="desktop" aria-label={c.quickLinks}>
              <NavLinks items={primary} />
            </nav>
            <Action />
            <details className="mobile">
              <summary aria-label={c.menu}>
                <Menu />
              </summary>
              <nav aria-label={c.quickLinks}>
                <NavLinks items={primary} />
              </nav>
            </details>
          </div>
        </header>
      </div>
    </>
  );
}
