import Image from "next/image";
import { servicePhoto } from "@/data/media";
import terminalPhotos from "@/data/terminal-photos.json";

const detailSize = { width: 1600, height: 1067 };

type Photo = { key: string; alt: string };

export function ServicePhoto({ photo }: { photo: Photo }) {
  const src = servicePhoto(photo.key);
  return (
    src && (
      <Image
        className="servicePhoto detailPhoto"
        src={src}
        alt={photo.alt}
        {...detailSize}
        loading="eager"
      />
    )
  );
}

export function TerminalPhotos() {
  const photos = terminalPhotos.flatMap((photo) => {
    const src = servicePhoto(photo.key);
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
            {...detailSize}
            loading="lazy"
          />
        ))}
      </div>
    )
  );
}
