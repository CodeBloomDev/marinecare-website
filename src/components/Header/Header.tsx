"use client";
import Link from "next/link";
import { useState } from "react";
import { Brand } from "@/components/Brand";
import { links } from "./Header.constants";
export function Header() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="topbar"><div className="container topbar-inner"><span><strong>24/7 response</strong> &nbsp; | &nbsp; <a href="tel:+8801922666111">+880 1922 666111</a></span><span className="topbar-location">Chattogram, Bangladesh</span><div className="topbar-links"><a href="mailto:mail@marinecare-bd.com">mail@marinecare-bd.com</a></div></div></div>
    <header className="header"><div className="container header-inner">
      <Link className="brand" href="/" aria-label="MarineCare home"><Brand /></Link>
      <button className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav className="nav" id="main-nav" aria-label="Main navigation" data-open={open}>{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link className="button" href="/contact" onClick={() => setOpen(false)}>Request a surveyor <span aria-hidden="true">↗</span></Link></nav>
    </div></header>
  </>;
}
