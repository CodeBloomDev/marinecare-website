import Image from "next/image";
import { firmLogos } from "@/data/firmLogos";
import { office } from "@/data/office";

export function Firms() {
  return (
    <div className="firmGrid">
      {office.firms.map(([name, location]) => {
        const { src, width } = firmLogos[name];
        return (
          <div key={name}>
            <div className="firmLogo">
              <Image src={src} alt={name} style={{ width }} loading="lazy" />
            </div>
            <small>{location}</small>
          </div>
        );
      })}
    </div>
  );
}
