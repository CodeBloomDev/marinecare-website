import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import type { AlbumPhoto } from "./Album.types";

type Props = {
  photos: AlbumPhoto[];
  at: number;
  onPick: (index: number) => void;
};

export function AlbumGrid({ photos, at, onPick }: Props) {
  const current = useRef<HTMLButtonElement>(null);
  // Coming back from a large photo returns to its thumbnail, not to the top.
  useLayoutEffect(() => {
    if (current.current?.closest("[open]")) current.current.focus();
  }, []);
  return (
    <ul className="albumGrid">
      {photos.map(({ thumb, alt, caption }, i) => (
        <li key={thumb}>
          <button
            type="button"
            ref={i === at ? current : undefined}
            title={caption}
            onClick={() => onPick(i)}
          >
            <Image
              className={i === at ? "albumActive" : undefined}
              src={thumb}
              alt={alt}
              width={800}
              height={533}
            />
          </button>
        </li>
      ))}
    </ul>
  );
}
