import { notFound } from "next/navigation";
import { Home } from "@/components/Home/Home";
import { Interior } from "@/components/Interior/Interior";
import { Policy } from "@/components/Policy/Policy";
import { pages, policies, href } from "@/data/pages";
import { people } from "@/data/company";
import { office } from "@/data/office";
import { social } from "@/data/social";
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
    title: name + " | Marinecare",
    description,
    ...social(name, description, href(k)),
    robots: Object.hasOwn(policies, k) ? "noindex" : undefined,
    alternates: { canonical: href(k) },
  };
}
export default async function Page({ params }: Props) {
  const k = await key(params);
  const person = people.find((p) => k === "surveyors/" + p.slug);
  const firm = {
    "@type": "LocalBusiness",
    "@id": office.url + "/#office",
    name: office.name,
    url: office.url,
    logo: office.url + "/logo-blue.svg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Faruk Chamber (7th Fl), 1403 Sk. Mujib Road",
      addressLocality: "Chattogram",
      postalCode: "4100",
      addressCountry: "BD",
    },
    telephone: office.phones,
    email: office.emails[0],
    areaServed: office.ports,
    image: office.url + "/media/deck.webp",
  };
  const entity = person
    ? {
        "@type": "Person",
        name: person.name,
        jobTitle: person.role,
        url: office.url + href(k),
        image: office.url + "/media/" + person.photo + ".webp",
        worksFor: firm,
      }
    : firm;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            ...entity,
          }).replace(/</g, "\\u003c"),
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
