// Returns undefined to send the whole file, or null when the range cannot be met.
export function parseRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header ?? "");
  if (!match || (!match[1] && !match[2])) return undefined;
  const last = size - 1;
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), last) : last;
  if (match[1] && match[2] && Number(match[2]) < start) return undefined;
  return start > last ? null : { start, end };
}
