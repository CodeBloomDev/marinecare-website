import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { office, phoneUrl, chatUrl } from "@/data/office";
import { copy as c } from "@/data/copy";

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
              <a
                className="officeChat"
                href={chatUrl(number)}
                aria-label={c.chat + " " + number}
              >
                <MessageCircle aria-hidden />
                {c.chat}
              </a>
            </li>
          ))}
        </ul>
        <section className="officeCardSection">
          <Mail aria-hidden />
          <div>
            <h3>{c.email}</h3>
            {office.emails.map((email) => (
              <a key={email} href={"mailto:" + email}>
                {email}
              </a>
            ))}
          </div>
        </section>
        <section className="officeCardSection">
          <MapPin aria-hidden />
          <div>
            <h3>{c.office}</h3>
            <address>{office.address}</address>
            {office.landlines.map((number) => (
              <a key={number} href={phoneUrl(number)}>
                {number}
              </a>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
