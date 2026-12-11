export function Placeholder({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/g).map((part, i) =>
    part.startsWith("[") ? (
      <mark key={i} className="placeholder">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
