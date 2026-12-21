import { copy as c } from "@/data/copy";
import { policies } from "@/data/pages";
// JSON imports widen tuples, so the clause shape is restated here.
type Document = {
  title: string;
  intro: string[];
  clauses: [string, string[]][];
};
export function Policy({ page }: { page: keyof typeof policies }) {
  const p = policies[page] as Document;
  return (
    <article className="wrap section policy">
      <h1>{p.title}</h1>
      <p>{c.date}</p>
      {p.intro.map((text) => (
        <p key={text}>{text}</p>
      ))}
      <div className="policyGrid">
        <nav aria-label={c.contents}>
          <h2>{c.contents}</h2>
          <ol>
            {p.clauses.map(([title], i) => (
              <li key={title}>
                <a href={"#clause-" + (i + 1)}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {p.clauses.map(([title, body], i) => (
            <section id={"clause-" + (i + 1)} key={title}>
              <h2>
                {i + 1}. {title}
              </h2>
              {body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
