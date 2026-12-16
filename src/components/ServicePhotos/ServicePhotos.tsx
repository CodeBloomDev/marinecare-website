import Image from "next/image";
import { heroMedia } from "@/data/hero";
import { servicePhoto } from "@/data/media";
import terminalPhotos from "@/data/terminal-photos.json";

const detailSize = { width: 1600, height: 1067 };
const compactSize = { width: 800, height: 533 };

type Photo = { key: string; alt: string };

export function ServicePhoto({ photo }: { photo: Photo }) {
  const src = servicePhoto(photo.key);
  return (
    src && (
      <picture>
        <source
          media={heroMedia.mobileQuery}
          srcSet={servicePhoto(photo.key, true)}
        />
        <Image
          className="servicePhoto detailPhoto"
          src={src}
          alt={photo.alt}
          {...detailSize}
          loading="eager"
        />
      </picture>
    )
  );
}

export function TerminalPhotos() {
  const photos = terminalPhotos.flatMap((photo) => {
    const src = servicePhoto(photo.key, true);
    return src ? [{ ...photo, src }] : [];
  });
  return (
    photos.length > 0 && (
      <div className="cards terminalPhotos">
        {photos.map(({ key, src, alt }) => (
          <Image
            key={key}
            className="servicePhoto"
            src={src}
            alt={alt}
            {...compactSize}
            loading="lazy"
          />
        ))}
      </div>
    )
  );
}
