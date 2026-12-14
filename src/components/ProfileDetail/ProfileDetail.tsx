import { ServicePhoto } from "../ServicePhotos/ServicePhotos";
import { phoneUrl } from "@/data/office";
import { Placeholder } from "../Placeholder/Placeholder";
import { Portrait } from "../Portrait/Portrait";

import { Fragment } from "react";
import { people } from "@/data/company";
import { services } from "@/data/services";
import { copy as c } from "@/data/copy";
import { Action } from "../Links/Links";
export function ProfileDetail({ page }: { page: string }) {
  const service = services.find((s) => page === "services/" + s.slug),
    person = people.find((p) => page === "surveyors/" + p.slug);
  if (service)
    return (
      <>
        <ServicePhoto photo={service.photo} />
        <h2>{c.scope}</h2>
        <ul className="lines">
          {service.scope.map((s) => (
            <li key={s}>
              <Placeholder text={s} />
            </li>
          ))}
        </ul>
        <Action
          to="contact"
          query={"?type=survey&service=" + service.slug}
          label={c.requestSurvey}
        />
      </>
    );
  if (person)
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
  return null;
}
