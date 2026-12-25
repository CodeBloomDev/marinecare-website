import { heroMedia } from "@/data/hero";
import { publishedMedia } from "@/data/media";
import { HeroBackdrop } from "../HeroBackdrop/HeroBackdrop";
import { ArrowRight } from "lucide-react";
import { HomeCta } from "../HomeCta/HomeCta";
import { TmnBand } from "../TmnBand/TmnBand";
import { Strengths } from "../Strengths/Strengths";
import { copy as c } from "@/data/copy";
import { pages } from "@/data/pages";
import { Action, SectionHead } from "../Links/Links";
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
            <h1>
              {c.hero}
              <br />
              <em>{c.region}</em>
            </h1>
            <Strengths />
            <div className="actions">
              <Action />
              <a className="textLink" href="#services">
                {c.explore}
                <ArrowRight />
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
      <TmnBand />
      <section className="tint" id="services">
        <div className="wrap section">
          <SectionHead title={c.services} to="services" label={c.allServices} />
          <Services />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead
          title={c.coverage}
          to="ports-and-assignments"
          label={pages["ports-and-assignments"][0]}
        />
        <Ports />
      </section>
      <section className="tint">
        <div className="wrap section">
          <SectionHead title={c.team} to="about" label={c.allTeam} />
          <Team />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead
          title={c.work}
          to="ports-and-assignments"
          hash="#assignments"
          label={c.allWork}
        />
        <Gallery preview />
      </section>
      <HomeCta />
    </>
  );
}
