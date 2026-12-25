import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { copy } from "@/data/copy";
import type { AlbumPhoto } from "./Album.types";

const swipeDistance = 50;

type Props = {
  photos: AlbumPhoto[];
  at: number;
  onMove: (index: number) => void;
};

export function AlbumViewer({ photos, at, onMove }: Props) {
  const { full, thumb, alt, caption } = photos[at];
  const count = photos.length;
  const start = useRef<number | null>(null);

  useEffect(() => {
    function onKey({ key }: KeyboardEvent) {
      if (key === "ArrowLeft") onMove((at - 1 + count) % count);
      if (key === "ArrowRight") onMove((at + 1) % count);
    }
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [at, count, onMove]);

  const arrow = (step: number, label: string, Icon: typeof ChevronLeft) => (
    <button
      type="button"
      className="albumArrow"
      aria-label={label}
      autoFocus={step > 0}
      onClick={() => onMove((at + step + count) % count)}
    >
      <Icon aria-hidden />
    </button>
  );

  return (
    <figure
      className="albumViewer"
      onTouchStart={({ touches }) => {
        // Two fingers, or a page already zoomed in, mean zoom and pan, not a swipe.
        const zoomed = (visualViewport?.scale ?? 1) > 1;
        start.current =
          touches.length > 1 || zoomed ? null : touches[0].clientX;
      }}
      onTouchEnd={({ changedTouches }) => {
        if (start.current === null) return;
        const moved = changedTouches[0].clientX - start.current;
        start.current = null;
        if (Math.abs(moved) < swipeDistance) return;
        onMove((at + (moved < 0 ? 1 : -1) + count) % count);
      }}
    >
      {/* The thumbnail shows behind the photo until the full size has loaded. */}
      <Image
        key={full}
        className="albumActive"
        src={full}
        alt={alt}
        width={1600}
        height={1200}
        loading="eager"
        style={{ backgroundImage: `url(${thumb})` }}
      />
      {count > 1 && arrow(-1, copy.album.previous, ChevronLeft)}
      {count > 1 && arrow(1, copy.album.next, ChevronRight)}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
