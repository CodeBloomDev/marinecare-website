import Link from "next/link";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { copy as c } from "@/data/copy";
import { href } from "@/data/pages";
import { Coast } from "../Ports/Coast";

export function NotFound() {
  return (
    <section className="wrap section notFound">
      <h1>{c.notFound.title}</h1>
      <p className="lead">{c.notFound.text}</p>
      <div className="actions">
        <Link className="button" href="/">
          {c.notFound.home}
        </Link>
        <Link className="textLink" href={href("services")}>
          {c.allServices}
          <ArrowRight aria-hidden />
        </Link>
        <Link className="textLink" href={href("contact")}>
          {c.contactUs}
          <ArrowRight aria-hidden />
        </Link>
      </div>
      <div className="portChart" aria-hidden>
        <Coast />
        <p className="lostMark">
          4<LifeBuoy />4
        </p>
      </div>
    </section>
  );
}
