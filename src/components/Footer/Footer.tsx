import { MapPin } from "lucide-react";
import { FooterContact } from "../FooterContact/FooterContact";
import Image from "next/image";
import compass from "@/assets/tmn-compass.svg";
import { office } from "@/data/office";
import { copy as c } from "@/data/copy";
import { NavLinks } from "../Links/Links";
import { policies } from "@/data/pages";
import { tmn } from "@/data/tmn";
export function Footer() {
  return (
    <footer>
      <div className="wrap footgrid">
        <div className="footerBrand">
          <Image src="/logo.svg" width={200} height={45} alt={c.brand} />
          <address className="footerAddress">
            <MapPin aria-hidden />
            <span>{office.address}</span>
          </address>
          <a className="footerBadge" href={tmn.listing} rel="noopener">
            <Image src={compass} alt="" />
            <span>
              <strong>{tmn.name}</strong>
              {tmn.badge}
            </span>
          </a>
        </div>
        <nav className="footerNav" aria-label={c.quickLinks}>
          <strong>{c.quickLinks}</strong>
          <NavLinks items={["about", "services", "coverage", "contact"]} />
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
          <NavLinks items={Object.keys(policies)} />
        </nav>
      </div>
    </footer>
  );
}
