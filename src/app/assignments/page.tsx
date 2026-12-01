import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { ContactBand } from "@/components/Home";
export const metadata = { title: "Assignments" };
export default function AssignmentsPage() {
  return <main id="main"><PageIntro label="Our work" title="Experience in the field." description="MarineCare supports a broad range of vessel, cargo and port-related instructions." /><section className="section"><div className="container content-grid"><div><div className="eyebrow">Assignments</div><h2>Survey experience across maritime operations.</h2><p>Our work spans vessel condition and casualty investigations, cargo surveys and loss control, marine operations and port facility security.</p><p>Specific assignment details are shared subject to client confidentiality. Contact our team to discuss relevant experience for your requirements.</p><a className="text-link" href="https://marinecare-bd.com/what_we_do">View the existing assignment gallery <ArrowUpRight aria-hidden="true" size="1em" /></a></div><aside className="sidebar"><h3>Talk to our team</h3><p>We can discuss the relevant experience and scope for your instruction.</p><a className="button" href="/contact">Contact MarineCare <ArrowUpRight aria-hidden="true" size="1em" /></a></aside></div></section><ContactBand /></main>;
}
