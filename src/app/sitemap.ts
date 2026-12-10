import { pages, href } from "@/data/pages";
import { office } from "@/data/office";
export const dynamic = "force-static";
export default function sitemap() {
  return Object.keys(pages).map((k) => ({ url: office.url + href(k) }));
}
