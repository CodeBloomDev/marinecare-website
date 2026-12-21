import { copy as c } from "@/data/copy";
import type { services } from "@/data/services";
import { Action } from "../Links/Links";
import { ServicePhoto } from "../ServicePhotos/ServicePhotos";

type Service = (typeof services)[number];
const facts = [
  ["attend", c.attend],
  ["report", c.report],
  ["receive", c.receive],
] as const;

export function ServiceDetail({ service }: { service: Service }) {
  const given = facts.filter(([key]) => key in service);
  return (
    <>
      <ServicePhoto photo={service.photo} />
      <h2>{c.scope}</h2>
      <ul className="lines">
        {service.scope.map((s) =>
          typeof s === "string" ? (
            <li key={s}>{s}</li>
          ) : (
            <li key={s[0]}>
              {s[0]}
              <ul>
                {s.slice(1).map((sub) => (
                  <li key={sub}>{sub}</li>
                ))}
              </ul>
            </li>
          ),
        )}
      </ul>
      {given.length > 0 && (
        <dl className="register">
          {given.map(([key, label]) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>{service[key as keyof Service] as string}</dd>
            </div>
          ))}
        </dl>
      )}
      <Action
        to="contact"
        query={"?type=survey&service=" + service.slug}
        label={c.requestSurvey}
      />
    </>
  );
}
