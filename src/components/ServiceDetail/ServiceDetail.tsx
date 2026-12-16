import { copy as c } from "@/data/copy";
import type { services } from "@/data/services";
import { Action } from "../Links/Links";
import { Placeholder } from "../Placeholder/Placeholder";
import { ServicePhoto } from "../ServicePhotos/ServicePhotos";

export function ServiceDetail({
  service,
}: {
  service: (typeof services)[number];
}) {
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
}
