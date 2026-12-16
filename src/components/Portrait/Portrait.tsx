import { media } from "@/data/media";

export function Portrait({
  photo,
  name = "",
  compact = false,
}: {
  photo: string;
  name?: string;
  compact?: boolean;
}) {
  const srcSet = [
    [media[photo + "-72"], 72],
    [media[photo], 240],
    [media[photo + "-600"], 600],
  ]
    .map(([url, width]) => url + " " + width + "w")
    .join(", ");
  return (
    <picture>
      <source
        srcSet={srcSet}
        sizes={compact ? "(max-width: 46rem) 70px, 100px" : "122px"}
      />
      {/* The static export supplies its own width candidates. */}
      <img
        src={media[photo]}
        alt={name}
        width={compact ? 100 : 122}
        height={compact ? 120 : 148}
        loading="lazy"
      />
    </picture>
  );
}
