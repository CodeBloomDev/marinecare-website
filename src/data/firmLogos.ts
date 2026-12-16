import type { StaticImageData } from "next/image";
import aeghiscorp from "@/assets/firms/aeghiscorp.webp";
import battermannTillery from "@/assets/firms/battermann-tillery.svg";
import jlbExpertises from "@/assets/firms/jlb-expertises.svg";
import korhi from "@/assets/firms/korhi.png";
import offing from "@/assets/firms/offing.png";
import wkWebster from "@/assets/firms/wk-webster.png";

// Keys match the firm names in office.ts. Widths in pixels balance the marks by eye
// and stay close to the native size of the small PNG files, so they remain sharp.
export const firmLogos: Record<
  string,
  { src: StaticImageData; width: number }
> = {
  "Battermann & Tillery": { src: battermannTillery, width: 300 },
  "JLB Expertises": { src: jlbExpertises, width: 215 },
  "W K Webster": { src: wkWebster, width: 140 },
  "Aeghiscorp Maritime Ventures": { src: aeghiscorp, width: 330 },
  "KORHI Average Adjusters & Surveyors": { src: korhi, width: 240 },
  "Offing Group": { src: offing, width: 185 },
};
