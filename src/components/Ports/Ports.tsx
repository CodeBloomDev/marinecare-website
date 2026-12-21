import type { CSSProperties } from "react";
import { Anchor, ChevronDown, MapPin } from "lucide-react";
import { copy } from "@/data/copy";
import { office } from "@/data/office";
import { portDetails, portMaps } from "@/data/ports";
import { Coast } from "./Coast";
import { bounds, portPositions } from "./Ports.constants";
import { chartPosition } from "./Ports.utils";

export function Ports() {
  return (
    <div className="portChart">
      <Coast />
      <span className="bay" aria-hidden>
        {copy.bay}
      </span>
      <ul>
        {office.ports.map((name) => {
          const position = chartPosition(portPositions[name], bounds);
          const style = { ...position, "--x": parseFloat(position.left) };
          return (
            <li key={name} style={style as CSSProperties}>
              <details name="ports">
                <summary>
                  <span className="portIcon">
                    <Anchor aria-hidden />
                  </span>
                  <span>
                    {name} {copy.port}
                    {name === office.city && <small>{copy.office}</small>}
                  </span>
                  <ChevronDown className="portMore" aria-hidden />
                </summary>
                <p>{portDetails[name]}</p>
                <a
                  href={portMaps[name]}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${name} ${copy.port}: ${copy.viewMap}`}
                >
                  <MapPin aria-hidden />
                  {copy.viewMap}
                </a>
              </details>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
