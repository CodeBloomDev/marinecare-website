import { people } from "@/data/company";
import { services } from "@/data/services";
import { copy as c } from "@/data/copy";
import { CtaBand } from "../CtaBand/CtaBand";
import { Gallery } from "../Gallery/Gallery";
import { Intro } from "../Intro/Intro";
import { Ports } from "../Ports/Ports";
import { Equipment } from "../Equipment/Equipment";
import { Services } from "../ServiceCards/ServiceCards";
import { EnquiryForm } from "../EnquiryForm/EnquiryForm";
import { Contacts } from "../OfficeContacts/OfficeContacts";
import { ServiceDetail } from "../ServiceDetail/ServiceDetail";
import { SurveyorDetail } from "../SurveyorDetail/SurveyorDetail";
import { Practice } from "../Practice/Practice";
function Content({ page }: { page: string }) {
  const person = people.find((p) => page === "surveyors/" + p.slug);
  if (person) return <SurveyorDetail person={person} />;
  switch (page) {
    case "services":
      return (
        <>
          <Services />
          <Equipment />
        </>
      );
    case "ports-and-assignments":
      return (
        <>
          <Ports />
          <section
            className="assignments"
            id="assignments"
            aria-labelledby="assignments-title"
          >
            <h2 id="assignments-title">{c.assignments}</h2>
            <p>{c.assignmentsIntro}</p>
            <Gallery />
          </section>
        </>
      );
    case "about":
      return <Practice />;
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
  const service = services.find((s) => page === "services/" + s.slug);
  if (service) return <ServiceDetail service={service} />;
  return (
    <>
      <div className="wrap section inside">
        <Intro page={page} />
        <Content page={page} />
      </div>
      <CtaBand page={page} />
    </>
  );
}
