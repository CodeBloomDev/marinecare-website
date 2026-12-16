import Image from "next/image";
import { gallery } from "@/data/company";
import { media } from "@/data/media";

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
