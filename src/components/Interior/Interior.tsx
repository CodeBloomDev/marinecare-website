import { TerminalPhotos } from "../ServicePhotos/ServicePhotos";
import { Placeholder } from "../Placeholder/Placeholder";
import Link from "next/link";
import { pages } from "@/data/pages";
import { equipment, people } from "@/data/company";
import { services } from "@/data/services";
import { copy as c } from "@/data/copy";
import { Action } from "../Links/Links";
import { Firms } from "../Firms/Firms";
import { Gallery } from "../Gallery/Gallery";
import { Ports } from "../Ports/Ports";
import { Services } from "../ServiceCards/ServiceCards";
import { EnquiryForm } from "../EnquiryForm/EnquiryForm";
import { Contacts } from "../OfficeContacts/OfficeContacts";
import { ServiceDetail } from "../ServiceDetail/ServiceDetail";
import { SurveyorDetail } from "../SurveyorDetail/SurveyorDetail";
import { Practice } from "../Practice/Practice";
function Content({ page }: { page: string }) {
  const service = services.find((s) => page === "services/" + s.slug);
  if (service) return <ServiceDetail service={service} />;
  const person = people.find((p) => page === "surveyors/" + p.slug);
  if (person) return <SurveyorDetail person={person} />;
  switch (page) {
    case "services":
      return <Services />;
    case "clients":
      return <Firms />;
    case "coverage":
      return (
        <>
          <Ports />
          <p>{c.coverageNote}</p>
          <TerminalPhotos />
          <h2>{c.instructions}</h2>
          <p>{c.checklist}</p>
          <Action />
        </>
      );
    case "about":
    case "credentials":
      return <Practice page={page} />;
    case "equipment":
      return (
        <dl className="register">
          {equipment.map(([n, d]) => (
            <div key={n}>
              <dt>{n}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      );
    case "assignments":
      return (
        <>
          <h2>{c.gallery}</h2>
          <Gallery />
          <h2>{c.caseTitle}</h2>
          <p>
            <Placeholder text={c.case} /> · {c.caseNote}
          </p>
        </>
      );
    default:
      return (
        <div className="formGrid">
          <EnquiryForm />
          <Contacts />
        </div>
      );
  }
}
export function Interior({ page }: { page: string }) {
  const [title, description] = pages[page];
  return (
    <div className="wrap section inside">
      <div className="intro">
        <Link className="crumb" href="/">
          {c.home}
        </Link>
        <h1>{title}</h1>
        <p className={page === "about" ? "lead aboutLead" : "lead"}>
          {description}
        </p>
      </div>
      <Content page={page} />
    </div>
  );
}
