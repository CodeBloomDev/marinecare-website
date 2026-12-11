import { Placeholder } from "../Placeholder/Placeholder";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { office, chatUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
import { NavLinks } from "../Links/Links";
import { policies } from "@/data/pages";
export function Footer() {
  return (
    <footer>
      <div className="wrap footgrid">
        <div>
          <Image src="/logo-white.svg" width={190} height={35} alt={c.brand} />
          <p>{office.name}</p>
          <p>
            {c.registered} <Placeholder text={office.registration} />
            <br />
            {c.licence} <Placeholder text={office.licence} />
          </p>
        </div>
        <nav className="footerNav" aria-label={c.navigation}>
          <strong>{c.navigation}</strong>
          <NavLinks
            items={[
              "about",
              "services",
              "surveyors",
              "credentials",
              "clients",
              "testimonials",
              "assignments",
              "case-studies",
              "coverage",
              "equipment",
              "contact",
            ]}
          />
        </nav>
        <nav aria-label={c.legal}>
          <strong>{c.legal}</strong>
          <NavLinks items={Object.keys(policies)} />
        </nav>
        <section aria-labelledby="footer-contact">
          <strong id="footer-contact">{c.contactUs}</strong>
          <address className="footerContact">
            {office.phones.map((number) => (
              <div className="phoneRow" key={number}>
                <a href={phoneUrl(number)}>
                  <Phone aria-hidden />
                  {number}
                </a>
                <a
                  className="chatLink"
                  href={chatUrl(number)}
                  aria-label={c.chat + " " + number}
                >
                  <MessageCircle aria-hidden />
                  {c.chat}
                </a>
              </div>
            ))}
            <a href={"mailto:" + office.emails[0]}>
              <Mail aria-hidden />
              {office.emails[0]}
            </a>
            <div className="addressRow">
              <MapPin aria-hidden />
              <span>{office.address}</span>
            </div>
          </address>
        </section>
      </div>
      <div className="wrap copyright">
        © {new Date().getUTCFullYear()} {office.name}
      </div>
    </footer>
  );
}
