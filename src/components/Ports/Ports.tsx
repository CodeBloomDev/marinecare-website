import { copy } from "@/data/copy";
import { office } from "@/data/office";
import { bounds, chart, coastline, portPositions } from "./Ports.constants";
import { chartPosition } from "./Ports.utils";

export function Ports() {
  return (
    <div className="portChart">
      <svg viewBox={`0 0 ${chart.width} ${chart.height}`} aria-hidden>
        <defs>
          <path id="coastline" d={coastline} pathLength={1} />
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
      <span className="bay" aria-hidden>
        {copy.bay}
      </span>
      <ul>
        {office.ports.map((name) => (
          <li key={name} style={chartPosition(portPositions[name], bounds)}>
            <span>
              {name}
              {name === office.city && <small>{copy.office}</small>}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
