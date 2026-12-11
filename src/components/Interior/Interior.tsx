import { Placeholder } from "../Placeholder/Placeholder";
import Link from "next/link";
import { Testimonial } from "../Testimonial/Testimonial";
import { CaseStudy } from "../CaseStudy/CaseStudy";
import { ExampleCard } from "../ExampleCard/ExampleCard";
import { caseStudy, testimonial } from "@/data/examples";
import { pages, href } from "@/data/pages";
import { equipment } from "@/data/company";
import { copy as c } from "@/data/copy";
import { Action } from "../Links/Links";
import { Team, Firms, Gallery, Ports, Services } from "../Directory/Directory";
import { EnquiryForm } from "../EnquiryForm/EnquiryForm";
import { Contacts } from "../OfficeContacts/OfficeContacts";
import { ProfileDetail } from "../ProfileDetail/ProfileDetail";
import { Practice } from "../Practice/Practice";
function Content({ page }: { page: string }) {
  if (page === testimonial.path) return <Testimonial />;
  if (page === caseStudy.path) return <CaseStudy />;
  if (page.includes("/")) return <ProfileDetail page={page} />;
  switch (page) {
    case "testimonials":
      return <ExampleCard entry={testimonial} />;
    case "case-studies":
      return <ExampleCard entry={caseStudy} />;
    case "services":
      return <Services />;
    case "surveyors":
      return <Team />;
    case "clients":
      return <Firms />;
    case "coverage":
      return (
        <>
          <Ports />
          <p>{c.coverageNote}</p>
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
  const parent =
    page === testimonial.path || page === caseStudy.path
      ? page.split("/")[0]
      : "home";
  return (
    <div className="wrap section inside">
      <div className="intro">
        <Link className="crumb" href={href(parent)}>
          {parent === "home" ? c.home : pages[parent][0]}
        </Link>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </div>
      <Content page={page} />
    </div>
  );
}
