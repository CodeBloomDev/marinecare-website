import { people } from "@/data/company";
import { media } from "@/data/media";
import { office } from "@/data/office";
import { href } from "@/data/pages";
import { tmn } from "@/data/tmn";

// schema.org data: a person on surveyor pages, the firm everywhere else.
export function structuredData(page: string) {
  const person = people.find((p) => page === "surveyors/" + p.slug);
  const firm = {
    "@type": "LocalBusiness",
    "@id": office.url + "/#office",
    name: "MARINECARE",
    legalName: office.name,
    foundingDate: office.founded,
    url: office.url,
    logo: office.url + "/logo.svg",
    address: {
      "@type": "PostalAddress",
      streetAddress: office.street,
      addressLocality: office.city,
      postalCode: office.postcode,
      addressCountry: "BD",
    },
    telephone: office.phones,
    email: office.emails[0],
    areaServed: office.ports,
    memberOf: { "@type": "Organization", name: tmn.name, url: tmn.url },
    image: office.url + media.deck,
  };
  const principals = people.map((p) => ({
    "@type": "Person",
    name: p.name,
    jobTitle: p.role,
    telephone: p.phone,
    url: office.url + href("surveyors/" + p.slug),
    ...(p.photo ? { image: office.url + media[p.photo] } : {}),
  }));
  const profile = principals.find((p) => p.name === person?.name);
  const entity = profile
    ? { ...profile, worksFor: firm }
    : { ...firm, employee: principals };
  return { "@context": "https://schema.org", ...entity };
}
