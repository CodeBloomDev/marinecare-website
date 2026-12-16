import { Fragment } from "react";
import type { people } from "@/data/company";
import { copy as c } from "@/data/copy";
import { phoneUrl } from "@/data/office";
import { Action } from "../Links/Links";
import { Placeholder } from "../Placeholder/Placeholder";
import { Portrait } from "../Portrait/Portrait";

export function SurveyorDetail({
  person,
}: {
  person: (typeof people)[number];
}) {
  return (
    <div className="person">
      <Portrait photo={person.photo} name={person.name} />
      <div>
        <h2>{person.qualification}</h2>
        <p>{person.bio}</p>
        <p>
          <a href={phoneUrl(person.phone)}>{person.phone}</a>
        </p>
        {(
          [
            [c.credentialsTitle, person.credentials],
            [c.experience, person.scope],
            [c.memberships, person.memberships],
          ] as const
        )
          .filter(([, items]) => items.length)
          .map(([title, items]) => (
            <Fragment key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <Placeholder text={item} />
                  </li>
                ))}
              </ul>
            </Fragment>
          ))}
        <h3>{c.countries}</h3>
        <p>{person.countries}</p>
        <h3>{c.languages}</h3>
        <p>{person.languages}</p>
        <Action />
      </div>
    </div>
  );
}
