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
            {office.memberships.map((n) => (
              <li key={n}>
                {n === office.memberships.at(-1) ? c.membersNote : n}
              </li>
            ))}
          </ul>
          <h2>{c.appointments}</h2>
          <ul className="lines">
            {office.pending.map((n) => (
              <li key={n}>
                <b>{n}</b> · {c.pending} · <Placeholder text={c.certificate} />
              </li>
            ))}
          </ul>
        </>
      );
    default:
      return null;
  }
}
