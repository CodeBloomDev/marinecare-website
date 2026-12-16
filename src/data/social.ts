import { media } from "@/data/media";
import { office } from "./office";
export function social(title: string, description: string, url: string) {
  const images = [office.url + media.deck];
  return {
    openGraph: {
      title,
      description,
      url: office.url + url,
      siteName: office.short,
      images,
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images,
    },
  };
}
