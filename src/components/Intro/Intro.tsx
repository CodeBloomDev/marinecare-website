import Link from "next/link";
import { copy as c } from "@/data/copy";
import { pages } from "@/data/pages";

export function Intro({ page }: { page: string }) {
  const [title, description] = pages[page];
  return (
    <div className="intro">
      <Link className="crumb" href="/">
        {c.home}
      </Link>
      <h1>{title}</h1>
      <p className={page === "about" ? "lead aboutLead" : "lead"}>
        {description}
      </p>
    </div>
  );
}
