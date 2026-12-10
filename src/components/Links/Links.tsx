import { ArrowUpRight, ArrowRight } from "lucide-react";
import { copy, navLabels } from "@/data/copy";
import { href, pages } from "@/data/pages";
export function Action({
  to = "contact",
  label = copy.contactUs,
  plain = false,
}) {
  return (
    <a className={plain ? "textLink" : "button"} href={href(to)}>
      {label}
      <ArrowUpRight aria-hidden />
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
}: {
  title: string;
  to?: string;
  label?: string;
}) {
  return (
    <div className="sectionHead">
      <h2>{title}</h2>
      {to && (
        <a className="textLink" href={href(to)}>
          {label}
          <ArrowRight aria-hidden />
        </a>
      )}
    </div>
  );
}
