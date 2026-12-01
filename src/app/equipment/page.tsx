import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ContactBand } from "@/components/Home";
import { equipment } from "@/data/company";
export const metadata = { title: "Survey equipment" };
export default function EquipmentPage() {
  return <main id="main"><PageIntro label="Equipment" title="Tools for a closer look." description="Survey equipment supports our team in collecting practical inspection evidence." /><section className="section"><div className="container content-grid"><div><div className="eyebrow">Inspection tools</div><h2>Equipped for the task.</h2><p>MarineCare’s listed survey tools include equipment for hatch testing, cargo measurement and documentation.</p><ul>{equipment.map((item) => <li key={item}>{item}</li>)}</ul></div><aside className="sidebar"><h3>Discuss your requirements</h3><p>Contact us to confirm the equipment and survey scope appropriate to your instruction.</p><a className="button" href="/contact">Contact our team <ArrowUpRight aria-hidden="true" size="1em" /></a></aside></div></section><ContactBand /></main>;
}
