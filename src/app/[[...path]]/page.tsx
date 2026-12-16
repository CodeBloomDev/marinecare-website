import { notFound } from "next/navigation";
import { Home } from "@/components/Home/Home";
import { Interior } from "@/components/Interior/Interior";
import { Policy } from "@/components/Policy/Policy";
import { pages, policies, href } from "@/data/pages";
import { social } from "@/data/social";
import { structuredData } from "@/lib/structuredData";
type Props = { params: Promise<{ path?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((k) => ({
    path: k === "home" ? [] : k.split("/"),
  }));
}
async function key(params: Props["params"]) {
  const k = (await params).path?.join("/") || "home";
  if (!Object.hasOwn(pages, k)) notFound();
  return k;
}
export async function generateMetadata({ params }: Props) {
  const k = await key(params);
  const [name, description] = pages[k];
  return {
    title: name + " | MARINECARE",
    description,
    ...social(name, description, href(k)),
    robots: Object.hasOwn(policies, k) ? "noindex" : undefined,
    alternates: { canonical: href(k) },
  };
}
export default async function Page({ params }: Props) {
  const k = await key(params);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData(k)).replace(/</g, "\\u003c"),
        }}
      />
      {k === "home" ? (
        <Home />
      ) : Object.hasOwn(policies, k) ? (
        <Policy page={k as keyof typeof policies} />
      ) : (
        <Interior page={k} />
      )}
    </>
  );
}
