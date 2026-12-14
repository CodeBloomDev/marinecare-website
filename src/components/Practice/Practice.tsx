import Link from "next/link";
import { people } from "@/data/company";
import { Placeholder } from "../Placeholder/Placeholder";
import { office } from "@/data/office";
import { copy as c } from "@/data/copy";
import { Team } from "../Directory/Directory";
export function Practice({ page }: { page: string }) {
  switch (page) {
    case "about":
      return (
        <>
          <p className="measure">{c.company}</p>
          <h2>{c.details}</h2>
          <p>
            {office.name}
            <br />
            {c.office} · {office.address}
            <br />
            {c.founded} · <Placeholder text={office.founded} />
          </p>
          <p>
            {c.registered} · <Placeholder text={office.registration} />
            <br />
            {c.licence} · <Placeholder text={office.licence} />
          </p>
          <h2>{c.team}</h2>
          <Team />
        </>
      );
    case "credentials":
      return (
        <>
          <h2>{c.affiliation}</h2>
          <ul className="lines">
            {people.map((p) => (
              <li key={p.slug}>
                <Link href={"/surveyors/" + p.slug + "/"}>{p.name}</Link>
                <ul>
                  {p.memberships.map((m) => (
                    <li key={m}>
                      <Placeholder text={m} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p>{c.membersNote}</p>
        </>
      );
    default:
      return null;
  }
}
