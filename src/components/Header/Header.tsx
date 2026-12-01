"use client";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/Brand";
import { links } from "./Header.constants";
export function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="topbar"><div className="container topbar-inner"><span><strong>24/7 response</strong> &nbsp; | &nbsp; <a href="tel:+8801922666111">+880 1922 666111</a></span><span className="topbar-location">Chattogram, Bangladesh</span><div className="topbar-links"><a href="mailto:mail@marinecare-bd.com">mail@marinecare-bd.com</a></div></div></div>
    <header className="header"><div className="container header-inner">
      <span className="header-phone">Independent marine expertise</span>
      <Link className="brand" href="/" aria-label="MarineCare home"><Brand /></Link>
      <Link className="button header-action" href="/contact">Request a surveyor <ArrowUpRight aria-hidden="true" size="1em" /></Link>
      <button className="menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
    </div><nav className="nav" id="main-nav" aria-label="Main navigation" data-open={open}><div className="container nav-inner">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</div></nav></header>
  </>;
}
