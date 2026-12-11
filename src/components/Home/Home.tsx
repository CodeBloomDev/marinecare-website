import Image from "next/image";
import { HeroVideo } from "../HeroVideo/HeroVideo";
import { ArrowDownRight, ShieldCheck } from "lucide-react";
import { office } from "@/data/office";
import { copy as c, navLabels } from "@/data/copy";
import { Action, SectionHead } from "../Links/Links";
import { Firms, Gallery, Ports, Services, Team } from "../Directory/Directory";
export function Home() {
  return (
    <>
      <section className="hero">
        <picture className="heroBackdrop">
          <source media="(max-width: 46rem)" srcSet="/media/deck.webp" />
          <Image
            src="/media/deck-wide.webp"
            alt={c.deckAlt}
            fill
            sizes="100vw"
            fetchPriority="high"
            loading="eager"
          />
        </picture>
        {process.env.HERO_VIDEO_SRC && (
          <HeroVideo src={process.env.HERO_VIDEO_SRC} />
        )}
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
          <p className="heroCredit">
            <span>{c.archive}</span>
            {c.caption}
          </p>
        </div>
      </section>
      <div className="proof">
        <div className="wrap">
          <span className="eyebrow">
            <ShieldCheck />
            {c.members}
          </span>
          {office.memberships.map((n) => (
            <strong key={n}>{n}</strong>
          ))}
        </div>
      </div>
      <section className="wrap section" id="services">
        <SectionHead title={c.services} to="services" label={c.allServices} />
        <Services />
      </section>
      <section className="tint">
        <div className="wrap section">
          <SectionHead title={c.team} to="surveyors" label={c.allTeam} />
          <Team />
        </div>
      </section>
      <section className="wrap section">
        <SectionHead title={c.firms} to="clients" label={navLabels.clients} />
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
          <h2>{c.contact}</h2>
          <p>{c.contactText}</p>
          <Action />
        </div>
      </div>
    </>
  );
}
