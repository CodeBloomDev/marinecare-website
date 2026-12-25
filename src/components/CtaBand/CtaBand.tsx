import { MessageCircle, Phone } from "lucide-react";
import { copy as c } from "@/data/copy";
import { people } from "@/data/company";
import { ctas } from "@/data/cta";
import { chatUrl, office, phoneUrl } from "@/data/office";
import { Action } from "../Links/Links";

export function CtaContent({ page }: { page: string }) {
  const [section, slug] = page.split("/");
  const key = section === "services" && slug ? "service" : section;
  const { title, text, survey, explore } = ctas[key];
  const person = people.find((p) => page === "surveyors/" + p.slug);
  return (
    <>
      <h2 id="cta-title">
        {person ? title + " " + person.name.replace(" ", "\u00a0") : title}
      </h2>
      {text && <p>{text}</p>}
      <div className="bandActions">
        {person ? (
          <>
            <a className="button" href={phoneUrl(person.phone)}>
              <Phone aria-hidden />
              {c.callDirect}: {person.phone}
            </a>
            <Action plain label={c.sendMail} />
          </>
        ) : page === "contact" ? (
          <a className="button" href={chatUrl(office.phones[0])}>
            <MessageCircle aria-hidden />
            {c.chat}
          </a>
        ) : (
          <>
            <Action
              label={survey ? c.requestSurvey : c.contactUs}
              query={survey ? "?type=survey" : ""}
            />
            {explore && (
              <Action outline to="services" label={c.exploreServices} />
            )}
          </>
        )}
      </div>
    </>
  );
}

// Closing band on every page except the legal and individual service pages.
export function CtaBand({ page }: { page: string }) {
  return (
    <section className="band" aria-labelledby="cta-title">
      <div className="wrap section">
        <CtaContent page={page} />
      </div>
    </section>
  );
}
