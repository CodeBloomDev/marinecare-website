import { existsSync } from "node:fs";
import { join } from "node:path";

import bhuiyan_600 from "@/assets/media/bhuiyan-600.webp";
import bhuiyan_72 from "@/assets/media/bhuiyan-72.webp";
import bhuiyan from "@/assets/media/bhuiyan.webp";
import deck_wide from "@/assets/media/deck-wide.webp";
import deck from "@/assets/media/deck.webp";
import hold from "@/assets/media/hold.webp";
import hoque_600 from "@/assets/media/hoque-600.webp";
import hoque_72 from "@/assets/media/hoque-72.webp";
import hoque from "@/assets/media/hoque.webp";
import hull from "@/assets/media/hull.webp";
import lift from "@/assets/media/lift.webp";
import rahman_600 from "@/assets/media/rahman-600.webp";
import rahman_72 from "@/assets/media/rahman-72.webp";
import rahman from "@/assets/media/rahman.webp";

export const media: Record<string, string> = {
  "bhuiyan-600": bhuiyan_600.src,
  "bhuiyan-72": bhuiyan_72.src,
  bhuiyan: bhuiyan.src,
  "deck-wide": deck_wide.src,
  deck: deck.src,
  hold: hold.src,
  "hoque-600": hoque_600.src,
  "hoque-72": hoque_72.src,
  hoque: hoque.src,
  hull: hull.src,
  lift: lift.src,
  "rahman-600": rahman_600.src,
  "rahman-72": rahman_72.src,
  rahman: rahman.src,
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
