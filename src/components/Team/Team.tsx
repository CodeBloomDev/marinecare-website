import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { people } from "@/data/company";
import { copy } from "@/data/copy";
import { href } from "@/data/pages";
import { Portrait } from "../Portrait/Portrait";
import { Facts } from "../SurveyorDetail/Facts";

export function Team() {
  return (
    <div className="cards">
      {people.map((p) => (
        <Link
          className="profileCard"
          key={p.slug}
          href={href("surveyors/" + p.slug)}
        >
          <Portrait photo={p.photo} compact />
          <div>
            <small>{p.qualification}</small>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
            <Facts person={p} />
            <span className="textLink">
              {copy.seeDetails}
              <ArrowRight aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
