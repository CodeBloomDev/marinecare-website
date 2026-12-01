import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { ContactBand } from "@/components/Home";
import { services } from "@/data/services";
export const metadata = { title: "Marine surveying services" };
export default function ServicesPage() {
  return <main id="main"><PageIntro label="Our services" title="Expertise for the decisions that matter." description="Independent surveys, investigations and advice for the maritime and insurance industries." /><section className="section"><div className="container"><div className="services-grid">{services.map((service, i) => <Link href={`/services/${service.id}`} className="service-card" key={service.id}><span className="service-num">0{i + 1} / SERVICE</span><h3>{service.title}</h3><p>{service.description}</p><span className="text-link">Explore service <ArrowUpRight aria-hidden="true" size="1em" /></span></Link>)}</div></div></section><ContactBand /></main>;
}
