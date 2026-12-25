import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { office, chatUrl, mailUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
import { ContactLinks, Separator } from "../ContactLinks/ContactLinks";

export function Contacts() {
  return (
    <aside className="officeCard" aria-labelledby="office-contact-title">
      <div className="officeCardHeader">
        <Phone aria-hidden />
        <h2 id="office-contact-title">{c.urgent}</h2>
      </div>
      <div className="officeCardBody">
        <ul className="officeCallList">
          {office.phones.map((number) => (
            <li key={number}>
              <a className="officeNumber" href={phoneUrl(number)}>
                {number}
              </a>
              <Separator />
              <a
                className="officeChat"
                href={chatUrl(number)}
                aria-label={c.chat + " " + number}
              >
                <MessageCircle aria-hidden />
                {c.chat}
              </a>
              <Separator />
            </li>
          ))}
        </ul>
        <section className="officeCardSection">
          <Mail aria-hidden />
          <div>
            <h3>{c.email}</h3>
            <ContactLinks values={office.emails} to={mailUrl} />
          </div>
        </section>
        <section className="officeCardSection">
          <MapPin aria-hidden />
          <div>
            <h3>{c.office}</h3>
            <address>{office.address}</address>
            <ContactLinks values={office.landlines} to={phoneUrl} />
          </div>
        </section>
      </div>
    </aside>
  );
}
