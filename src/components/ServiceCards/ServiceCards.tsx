import Image from "next/image";
import {
  ArrowUpRight,
  ShieldCheck,
  Ship,
  Boxes,
  Waves,
  ClipboardCheck,
  LockKeyhole,
} from "lucide-react";
import { services } from "@/data/services";
import { servicePhoto } from "@/data/media";
const icons = [ShieldCheck, Ship, Boxes, Waves, ClipboardCheck, LockKeyhole];
export function Services() {
  return (
    <div className="serviceGrid">
      {services.map((s, i) => {
        const Icon = icons[i];
        const image = servicePhoto(s.photo.key, true);
        return (
          <a key={s.slug} href={"/services/" + s.slug + "/"}>
            {image && (
              <Image
                className="servicePhoto"
                src={image}
                alt={s.photo.alt}
                width={800}
                height={533}
                loading="lazy"
              />
            )}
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
