import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { services } from "@/data/services";
export function generateStaticParams() { return services.map(({ id }) => ({ slug: id })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: services.find((service) => service.id === slug)?.title ?? "Service" };
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();
  return <main id="main"><PageIntro label="MarineCare services" title={service.title} description={service.description} /><section className="section"><div className="container content-grid"><div><div className="eyebrow">How we can help</div><h2>Scope of service</h2><p>Our surveyors provide independent technical support tailored to the instruction and circumstances.</p><ul>{service.scope.map((item) => <li key={item}>{item}</li>)}</ul><Link className="text-link" href="/services"><ArrowLeft aria-hidden="true" size="1em" /> All services</Link></div><aside className="sidebar"><h3>Need a surveyor?</h3><p>Share the vessel, location and your requirements with our team.</p><Link className="button" href="/contact">Send an enquiry <ArrowUpRight aria-hidden="true" size="1em" /></Link><p><a href="tel:+8801922666111">+880 1922 666111</a></p></aside></div></section></main>;
}
