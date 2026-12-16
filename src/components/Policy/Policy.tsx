import { Placeholder } from "../Placeholder/Placeholder";
import { copy as c } from "@/data/copy";
import { policies } from "@/data/pages";
export function Policy({ page }: { page: keyof typeof policies }) {
  const p = policies[page];
  return (
    <article className="wrap section policy">
      <p className="eyebrow">{c.draft}</p>
      <h1>{p.title}</h1>
      <p>
        <Placeholder text={c.date} />
      </p>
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
              <p>
                <Placeholder text={body} />
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
