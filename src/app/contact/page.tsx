import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { EnquiryForm } from "@/components/EnquiryForm";
export const metadata = { title: "Contact & survey enquiries" };
export default function ContactPage() {
  return <main id="main"><PageIntro label="Contact" title="Tell us how we can help." description="For urgent instructions, call our team. For other enquiries, share the details below." /><section className="section"><div className="container content-grid"><div><div className="eyebrow">Request a surveyor</div><h2>Start an enquiry.</h2><EnquiryForm /></div><aside className="sidebar"><h3>Contact MarineCare</h3><p><strong>24/7 response</strong><br /><a href="tel:+8801922666111">+880 1922 666111</a><br /><a href="tel:+8801718113111">+880 1718 113111</a></p><p><strong>Email</strong><br /><a href="mailto:mail@marinecare-bd.com">mail@marinecare-bd.com</a></p><p><strong>Office</strong><br />Faruk Chamber (7th floor),<br />1403 Sk. Mujib Road,<br />Chattogram 4100, Bangladesh</p><p><a className="text-link" href="https://maps.google.com/?q=Faruk+Chamber+1403+Sk+Mujib+Road+Chattogram">Find us on the map <ArrowUpRight aria-hidden="true" size="1em" /></a></p></aside></div></section></main>;
}
