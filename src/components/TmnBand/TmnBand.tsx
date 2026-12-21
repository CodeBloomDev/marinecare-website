import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import logo from "@/assets/tmn-survey-group.png";
import { tmn } from "@/data/tmn";

export function TmnLogo() {
  return <Image className="tmnLogo" src={logo} alt={tmn.name} />;
}

// Home page highlight for the TMN Survey Group association.
export function TmnBand() {
  return (
    <section className="tmnBand" aria-labelledby="tmn-band">
      <div className="wrap">
        <TmnLogo />
        <div>
          <p className="eyebrow">{tmn.eyebrow}</p>
          <h2 id="tmn-band">{tmn.member}</h2>
          <p>{tmn.band}</p>
          <a className="button" href={tmn.listing} rel="noopener">
            {tmn.link}
            <ArrowUpRight aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
