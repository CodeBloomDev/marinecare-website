import Link from "next/link";
import { Brand } from "@/components/Brand";
export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-grid">
    <div><div className="footer-brand"><Brand light /></div><p>Independent marine surveying, inspection and consultancy, based in Chattogram, Bangladesh.</p></div>
    <div><h3>Explore</h3><div className="footer-links"><Link href="/services">Services</Link><Link href="/about">About & surveyors</Link><Link href="/equipment">Equipment</Link><Link href="/assignments">Assignments</Link><Link href="/contact">Contact</Link></div></div>
    <div><h3>Get in touch</h3><div className="footer-links"><a href="tel:+8801922666111">+880 1922 666111</a><a href="mailto:mail@marinecare-bd.com">mail@marinecare-bd.com</a><span>Faruk Chamber (7th floor),<br />1403 Sk. Mujib Road,<br />Chattogram 4100, Bangladesh</span></div></div>
  </div><div className="footer-bottom"><span>© {new Date().getFullYear()} MarineCare Consultants Bangladesh Ltd.</span><span>Marine surveying & consultancy</span></div></div></footer>;
}
