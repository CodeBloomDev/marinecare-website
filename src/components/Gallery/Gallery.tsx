import assignments from "@/data/assignments.json";
import { servicePhoto } from "@/data/media";
import { services } from "@/data/services";
import { Album } from "../Album/Album";

type Photo = { key: string; alt: string; caption?: string };

// The home page shows one row; /ports-and-assignments/ shows them all.
const previewCount = 3;

function published({ key, alt, caption }: Photo) {
  const full = servicePhoto(key);
  const thumb = servicePhoto(key, true);
  return full && thumb ? [{ full, thumb, alt, caption }] : [];
}

// Assignments: add an entry to assignments.json and its files to resources/Photos.
// "service" is a service slug; "port" may be left empty. Without "photos", the
// album holds the cover alone.
export function Gallery({ preview = false }) {
  const shown = preview ? assignments.slice(0, previewCount) : assignments;
  return (
    <div className="cards">
      {shown.map(({ key, headline, alt, service, port, photos }) => {
        const src = servicePhoto(key, true);
        const album: Photo[] = photos ?? [{ key, alt }];
        const detail = [services.find((s) => s.slug === service)?.title, port]
          .filter(Boolean)
          .join(" · ");
        return (
          <figure key={key}>
            {src && (
              <Album
                title={headline}
                cover={{ src, alt }}
                photos={album.flatMap(published)}
              />
            )}
            <figcaption>
              <strong>{headline}</strong>
              {detail}
            </figcaption>
          </figure>
        );
      })}
    </div>
  );
}
