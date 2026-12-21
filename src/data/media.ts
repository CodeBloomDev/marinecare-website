import { existsSync } from "node:fs";
import { join } from "node:path";

import ansarul from "@/assets/media/ansarul.webp";
import ansarul_480 from "@/assets/media/ansarul-480.webp";
import ansarul_72 from "@/assets/media/ansarul-72.webp";
import deck from "@/assets/media/deck.webp";
import deck_wide from "@/assets/media/deck-wide.webp";
import fasihur from "@/assets/media/fasihur.webp";
import fasihur_480 from "@/assets/media/fasihur-480.webp";
import fasihur_72 from "@/assets/media/fasihur-72.webp";
import hold from "@/assets/media/hold.webp";
import hull from "@/assets/media/hull.webp";
import lift from "@/assets/media/lift.webp";
import zillur from "@/assets/media/zillur.webp";
import zillur_480 from "@/assets/media/zillur-480.webp";
import zillur_72 from "@/assets/media/zillur-72.webp";

export const media: Record<string, string> = {
  ansarul: ansarul.src,
  "ansarul-480": ansarul_480.src,
  "ansarul-72": ansarul_72.src,
  deck: deck.src,
  "deck-wide": deck_wide.src,
  fasihur: fasihur.src,
  "fasihur-480": fasihur_480.src,
  "fasihur-72": fasihur_72.src,
  hold: hold.src,
  hull: hull.src,
  lift: lift.src,
  zillur: zillur.src,
  "zillur-480": zillur_480.src,
  "zillur-72": zillur_72.src,
};

export function publishedMedia(path: string) {
  return existsSync(join(process.cwd(), "public", path)) ? path : undefined;
}

export function servicePhoto(key: string, compact = false) {
  const full = "/media/services/" + key;
  return (
    (compact ? publishedMedia(full + "-800.webp") : undefined) ??
    publishedMedia(full + ".webp")
  );
}
