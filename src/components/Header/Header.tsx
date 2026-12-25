import { Fragment } from "react";
import Link from "next/link";
import { Phone, MapPin, MessageCircle, Menu, ChevronDown } from "lucide-react";
import Image from "next/image";
import { office, chatUrl, phoneUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
import { Action, NavLinks } from "../Links/Links";
import { Separator } from "../ContactLinks/ContactLinks";
import { DropdownPanel } from "../Dropdown/Dropdown";
import { HoverDropdown } from "../Dropdown/HoverDropdown";
import { HeaderNav } from "./HeaderNav";
export function Header() {
  return (
    <>
      <a className="skip" href="#main">
        {c.skip}
      </a>
      <div className="stickyHead">
        <div className="utility">
          <div className="wrap">
            <span>
              <MapPin />
              {c.location}
            </span>
            <HoverDropdown className="utilityContact">
              <button type="button" popoverTarget="utility-contact-bubble">
                <Phone aria-hidden />
                {c.contactDetails}
                <ChevronDown aria-hidden />
              </button>
              <DropdownPanel
                className="utilityBubble"
                id="utility-contact-bubble"
                popover="auto"
              >
                {office.phones.map((number) => (
                  <Fragment key={number}>
                    <a href={phoneUrl(number)}>
                      <Phone aria-hidden />
                      {number}
                    </a>
                    <Separator />
                  </Fragment>
                ))}
                <a className="utilityChat" href={chatUrl(office.phones[0])}>
                  <MessageCircle aria-hidden />
                  {c.chat}
                </a>
              </DropdownPanel>
            </HoverDropdown>
          </div>
        </div>
        <header>
          <div className="wrap mast">
            <Link href="/">
              <Image
                src="/logo.svg"
                alt={c.brand}
                width={200}
                height={45}
                priority
              />
            </Link>
            <nav className="desktop" aria-label={c.quickLinks}>
              <HeaderNav />
            </nav>
            <Action />
            <details className="mobile">
              <summary aria-label={c.menu}>
                <Menu />
              </summary>
              <nav aria-label={c.quickLinks}>
                <NavLinks
                  items={["home", "about", "services", "ports-and-assignments"]}
                />
              </nav>
            </details>
          </div>
        </header>
      </div>
    </>
  );
}
