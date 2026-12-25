import { ArrowUpRight } from "lucide-react";
import { copy as c } from "@/data/copy";
import { tmn } from "@/data/tmn";
import { CompanyDetails } from "../CompanyDetails/CompanyDetails";
import { Team } from "../Team/Team";
import { TmnLogo } from "../TmnBand/TmnBand";

// About page body: TMN association, principals, then company registration.
export function Practice() {
  return (
    <>
      <section className="tmnAbout" id="tmn" aria-labelledby="tmn-about">
        <TmnLogo />
        <div>
          <p className="eyebrow">{tmn.eyebrow}</p>
          <h2 id="tmn-about">{tmn.aboutTitle}</h2>
          {tmn.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <a className="textLink" href={tmn.listing} rel="noopener">
            {tmn.link}
            <ArrowUpRight aria-hidden />
          </a>
        </div>
      </section>
      <h2>{c.meetPrincipalSurveyors}</h2>
      <Team />
      <h2>{c.details}</h2>
      <CompanyDetails />
    </>
  );
}
