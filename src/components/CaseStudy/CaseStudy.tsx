import { caseStudy } from "@/data/examples";

export function CaseStudy() {
  return (
    <article className="sampleCase">
      <p className="eyebrow">{caseStudy.label}</p>
      {caseStudy.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
    </article>
  );
}
