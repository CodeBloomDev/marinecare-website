import Link from "next/link";
import { ArrowUpRight, ArrowRight, Phone } from "lucide-react";
import { copy, navLabels } from "@/data/copy";
import { href, pages } from "@/data/pages";
export function Action({
  to = "contact",
  label = copy.contactUs,
  plain = false,
  outline = false,
  query = "",
}) {
  return (
    <a
      className={
        plain
          ? "textLink"
          : label === copy.contactUs
            ? "button contactButton"
            : outline
              ? "button buttonOutline"
              : "button"
      }
      href={href(to) + query}
    >
      {label === copy.contactUs && <Phone aria-hidden />}
      {label}
      {label !== copy.contactUs && <ArrowUpRight aria-hidden />}
    </a>
  );
}
export function NavLinks({ items }: { items: string[] }) {
  return items.map((key) => (
    <a key={key} href={href(key)}>
      {navLabels[key] ?? pages[key][0]}
    </a>
  ));
}
export function SectionHead({
  title,
  to,
  label,
  hash = "",
}: {
  title: string;
  to?: string;
  hash?: string;
  label?: string;
}) {
  return (
    <div className="sectionHead">
      <h2>{title}</h2>
      {to && (
        <Link className="textLink" href={href(to) + hash}>
          {label}
          <ArrowRight aria-hidden />
        </Link>
      )}
    </div>
  );
}
