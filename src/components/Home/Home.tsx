import { heroMedia } from "@/data/hero";
import { publishedMedia } from "@/data/media";
import { HeroBackdrop } from "../HeroBackdrop/HeroBackdrop";
import { ArrowDownRight, ShieldCheck } from "lucide-react";
import { copy as c, navLabels } from "@/data/copy";
import { Action, SectionHead } from "../Links/Links";
import { Firms } from "../Firms/Firms";
import { Gallery } from "../Gallery/Gallery";
import { Ports } from "../Ports/Ports";
import { Services } from "../ServiceCards/ServiceCards";
import { Team } from "../Team/Team";
export function Home() {
  const archive =
    !publishedMedia(heroMedia.posterWebp) &&
    !publishedMedia(heroMedia.posterJpeg);
  return (
    <>
      <section className="hero">
        <HeroBackdrop />
        <div className="wrap heroInner">
          <div className="heroCopy">
            <p className="eyebrow">
              <i />
              {c.eyebrow}
            </p>
            <h1>
              {c.hero}
              <br />
              <em>{c.region}</em>
            </h1>
            <p className="lead">{c.lead}</p>
            <div className="actions">
              <Action />
              <a className="textLink" href="#services">
                {c.explore}
                <ArrowDownRight />
              </a>
            </div>
          </div>
          {archive && (
            <p className="heroCredit">
              <span>{c.archive}</span>
              {c.caption}
            </p>
          )}
        </div>
      </section>
      <section className="wrap section" id="services">
        <SectionHead title={c.services} to="services" label={c.allServices} />
        <Services />
      </section>
      <div className="proof">
        <div className="wrap">
          <span className="eyebrow">
            <ShieldCheck />
            {c.details}
          </span>
          {c.proof} · {c.rjsc}
        </div>
      </div>
      <section className="tint">
        <div className="wrap section">
          <SectionHead title={c.team} to="about" label={c.allTeam} />
          <Team />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title={c.firms} />
        <Firms />
      </section>
      <section className="tint">
        <div className="wrap section">
          <SectionHead title={c.work} to="assignments" label={c.allWork} />
          <Gallery />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead
          title={c.coverage}
          to="coverage"
          label={navLabels.coverage}
        />
        <Ports />
      </section>
      <div className="band">
        <div className="wrap section">
          <h2>{c.networks}</h2>
          <Action />
        </div>
      </div>
    </>
  );
}
