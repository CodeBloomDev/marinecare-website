import Image from "next/image";
import assignments from "@/data/assignments.json";
import { media } from "@/data/media";
import { services } from "@/data/services";

// Assignment photos: add an entry to assignments.json and its file to src/assets/media.
// "service" is a service slug; "port" may be left empty.
export function Gallery() {
  return (
    <div className="cards">
      {assignments.map(({ photo, headline, alt, service, port }) => {
        const detail = [services.find((s) => s.slug === service)?.title, port]
          .filter(Boolean)
          .join(" · ");
        return (
          <figure key={photo}>
            <a className="photoLink" href={media[photo]}>
              <Image src={media[photo]} width={480} height={320} alt={alt} />
            </a>
            <figcaption>
              {headline && <strong>{headline}</strong>}
              {detail}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
