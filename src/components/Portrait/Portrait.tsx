export function Portrait({
  photo,
  name = "",
  compact = false,
}: {
  photo: string;
  name?: string;
  compact?: boolean;
}) {
  const base = "/media/" + photo;
  return (
    <picture>
      <source
        srcSet={base + "-72.webp 72w, " + base + ".webp 122w"}
        sizes={compact ? "(max-width: 46rem) 70px, 100px" : "122px"}
      />
      {/* The static export supplies its own width candidates. */}
      <img
        src={base + ".webp"}
        alt={name}
        width={compact ? 100 : 122}
        height={compact ? 120 : 148}
        loading="lazy"
      />
    </picture>
  );
}
