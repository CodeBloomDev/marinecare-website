import Image from "next/image";
import { heroMedia } from "@/data/hero";
import { servicePhoto } from "@/data/media";

const detailSize = { width: 1600, height: 1067 };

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
          className="servicePhoto"
          src={src}
          alt={photo.alt}
          {...detailSize}
          loading="eager"
        />
      </picture>
    )
  );
}
