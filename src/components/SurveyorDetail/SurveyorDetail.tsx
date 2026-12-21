import { Fragment } from "react";
import type { people } from "@/data/company";
import { copy as c } from "@/data/copy";
import { phoneUrl } from "@/data/office";
import { Action } from "../Links/Links";
import { Portrait } from "../Portrait/Portrait";
import { Facts } from "./Facts";

type Person = (typeof people)[number];

export function SurveyorDetail({ person }: { person: Person }) {
  const lists = [
    [c.credentialsTitle, person.credentials],
    [c.experience, person.experience],
    [c.memberships, person.memberships],
    [c.countries, person.countries],
  ] as const;
  const table = person.languages.every((row) => row.length === 2);
  return (
    <div className="person">
      <Portrait photo={person.photo} name={person.name} />
      <div>
        <p>
          <a href={phoneUrl(person.phone)}>{person.phone}</a>
        </p>
        <Facts person={person} />
        {person.bio.map((text) => (
          <p key={text}>{text}</p>
        ))}
        {lists.map(([title, items]) => (
          <Fragment key={title}>
            <h3>{title}</h3>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Fragment>
        ))}
        <h3>{c.languages}</h3>
        {table ? (
          <table className="languages">
            <tbody>
              {person.languages.map(([name, level]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>{person.languages.flat().join(" ")}</p>
        )}
        <Action />
      </div>
    </div>
  );
}
