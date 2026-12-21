import { chart, coastline } from "./Ports.constants";

export function Coast() {
  return (
    <svg viewBox={`0 0 ${chart.width} ${chart.height}`} aria-hidden>
      <defs>
        <path id="coastline" d={coastline} />
      </defs>
      <rect className="sea" width="100%" height="100%" />
      {["outer", "inner"].map((line) => (
        <g key={line} className={"shoreline " + line}>
          <use href="#coastline" />
          <use href="#coastline" />
        </g>
      ))}
      <use className="land" href="#coastline" />
    </svg>
  );
}
