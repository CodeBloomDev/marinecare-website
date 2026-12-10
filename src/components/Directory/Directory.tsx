import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  Ship,
  Boxes,
  Waves,
  ClipboardCheck,
  MapPin,
} from "lucide-react";
import { office } from "@/data/office";
import { services } from "@/data/services";
import { people, gallery } from "@/data/company";
const icons = [ShieldCheck, Ship, Boxes, Waves, ClipboardCheck];
export function Services() {
  return (
    <div className="serviceGrid">
      {services.map((s, i) => {
        const Icon = icons[i];
        return (
          <a key={s.slug} href={"/services/" + s.slug + "/"}>
            <Icon className="serviceIcon" />
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <ArrowUpRight className="corner" />
          </a>
        );
      })}
    </div>
  );
}
export function Team() {
  return (
    <div className="cards">
      {people.map((p) => (
        <a
          className="profileCard"
          key={p.slug}
          href={"/surveyors/" + p.slug + "/"}
        >
          <Image
            src={"/media/" + p.photo + ".webp"}
            alt=""
            width={100}
            height={120}
          />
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
          <Image
            src={"/media/" + id + ".webp"}
            width={480}
            height={320}
            alt={caption}
          />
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
