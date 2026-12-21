import { ArrowUpRight } from "lucide-react";
import { office } from "@/data/office";
import { copy as c } from "@/data/copy";
import { tmn } from "@/data/tmn";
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
      <p>
        {office.name}
        <br />
        {c.office} · {office.address}
        <br />
        {c.founded} · {office.founded}
      </p>
      <p>
        {c.registered} · {office.registration}
        <br />
        {c.licence} · {office.licence}
      </p>
    </>
  );
}
