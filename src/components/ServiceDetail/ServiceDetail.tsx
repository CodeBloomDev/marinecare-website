import { copy as c } from "@/data/copy";
import type { services } from "@/data/services";
import { CtaContent } from "../CtaBand/CtaBand";
import { Intro } from "../Intro/Intro";
import { ServicePhoto } from "../ServicePhotos/ServicePhotos";

type Service = (typeof services)[number];
const facts = [
  ["attend", c.attend],
  ["report", c.report],
  ["receive", c.receive],
] as const;

export function ServiceDetail({ service }: { service: Service }) {
  const given = facts.filter(([key]) => key in service);
  const page = "services/" + service.slug;
  return (
    <div className="wrap section inside servicePage">
      <Intro page={page} />
      <ServicePhoto photo={service.photo} />
      <div className="serviceText">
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
      </div>
      <aside className="serviceCta" aria-labelledby="cta-title">
        <CtaContent page={page} />
      </aside>
    </div>
  );
}
