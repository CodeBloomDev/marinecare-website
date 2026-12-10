import Image from "next/image";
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
        <h2>{c.scope}</h2>
        <ul className="lines">
          {service.scope.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <Action />
      </>
    );
  if (person)
    return (
      <div className="person">
        <Image
          src={"/media/" + person.photo + ".webp"}
          alt={person.name}
          width={160}
          height={196}
        />
        <div>
          <h2>{person.qualification}</h2>
          <p>{person.bio}</p>
          <h3>{c.experience}</h3>
          <p>{person.scope}</p>
          <Action />
        </div>
      </div>
    );
  return null;
}
