import { media } from "@/data/media";
import { Portrait } from "../Portrait/Portrait";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { office } from "@/data/office";
import { people, gallery } from "@/data/company";
export function Team() {
  return (
    <div className="cards">
      {people.map((p) => (
        <a
          className="profileCard"
          key={p.slug}
          href={"/surveyors/" + p.slug + "/"}
        >
          <Portrait photo={p.photo} compact />
          <div>
            <small>{p.qualification}</small>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
          </div>
          <ArrowUpRight className="corner" />
        </a>
      ))}
    </div>
  );
}
export function Firms() {
  return (
    <div className="firmGrid">
      {office.firms.map(([n, l]) => (
        <div key={n}>
          <h3>{n}</h3>
          <small>{l}</small>
        </div>
      ))}
    </div>
  );
}
export function Gallery() {
  return (
    <div className="cards">
      {gallery.map(([id, caption]) => (
        <figure key={id}>
          <Image src={media[id]} width={480} height={320} alt={caption} />
          <figcaption>{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
export function Ports() {
  return (
    <div className="portGrid">
      {office.ports.map((n) => (
        <div key={n}>
          <MapPin />
          {n}
        </div>
      ))}
    </div>
  );
}

export { Services } from "../ServiceCards/ServiceCards";
