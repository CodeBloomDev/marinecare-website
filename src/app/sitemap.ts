import { pages, href, policies } from "@/data/pages";
import { office } from "@/data/office";
export const dynamic = "force-static";
export default function sitemap() {
  return Object.keys(pages)
    .filter((k) => !Object.hasOwn(policies, k))
    .map((k) => ({ url: office.url + href(k) }));
}
