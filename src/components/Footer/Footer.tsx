import Link from "next/link";
import { FooterContact } from "../FooterContact/FooterContact";
import Image from "next/image";
import { office } from "@/data/office";
import { copy as c } from "@/data/copy";
import { NavLinks } from "../Links/Links";
import { policies } from "@/data/pages";
export function Footer() {
  return (
    <footer>
      <div className="wrap footgrid">
        <div>
          <Image src="/logo-white.svg" width={190} height={35} alt={c.brand} />
          <dl className="footerRegistration">
            <div>
              <dt>{c.registered}</dt>
              <dd>
                {office.registration.replace(
                  / of 2007 \(RJSC, Chattogram\)$/,
                  "",
                )}
              </dd>
            </div>
            <div>
              <dt>{c.licence}</dt>
              <dd>
                {office.licence.replace(
                  / \(Chattogram City Corporation e-Trade License\)$/,
                  "",
                )}
              </dd>
            </div>
          </dl>
        </div>
        <nav className="footerNav" aria-label={c.quickLinks}>
          <strong>{c.quickLinks}</strong>
          <NavLinks
            items={[
              "about",
              "services",
              "surveyors",
              "credentials",
              "clients",
              "assignments",
              "coverage",
              "equipment",
              "contact",
            ]}
          />
        </nav>
        <section aria-labelledby="footer-contact">
          <strong id="footer-contact">{c.contactUs}</strong>
          <FooterContact />
        </section>
      </div>
      <div className="wrap copyright">
        <span>
          © {new Date().getUTCFullYear()} {office.name}
        </span>
        <nav aria-label={c.legal}>
          <NavLinks
            items={Object.keys(policies).filter(
              (key) => key !== "standard-operating-procedures",
            )}
          />
          <Link href="/standard-operating-procedures/">{c.sops}</Link>
        </nav>
      </div>
    </footer>
  );
}
