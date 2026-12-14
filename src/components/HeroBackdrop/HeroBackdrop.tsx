import Image from "next/image";
import { heroMedia } from "@/data/hero";
import { media, publishedMedia } from "@/data/media";
import { copy } from "@/data/copy";
import { HeroVideo } from "../HeroVideo/HeroVideo";

export function HeroBackdrop() {
  const webp = publishedMedia(heroMedia.posterWebp);
  const jpeg = publishedMedia(heroMedia.posterJpeg);
  const hasPoster = Boolean(webp || jpeg);
  const hasVideo = [
    heroMedia.desktopWebm,
    heroMedia.desktopMp4,
    heroMedia.mobileMp4,
  ].every(publishedMedia);

  return (
    <>
      <picture className="heroBackdrop">
        {webp && <source srcSet={webp} type="image/webp" />}
        {!hasPoster && (
          <source media={heroMedia.mobileQuery} srcSet={media.deck} />
        )}
        <Image
          src={jpeg ?? webp ?? media["deck-wide"]}
          alt={hasPoster ? "" : copy.deckAlt}
          fill
          sizes="100vw"
          fetchPriority="high"
          loading="eager"
        />
      </picture>
      {hasVideo && <HeroVideo />}
    </>
  );
}
