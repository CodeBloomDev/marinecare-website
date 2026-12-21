import { copy as c } from "@/data/copy";

// Four key points, shown in the hero in place of a subtitle.
export function Strengths() {
  return (
    <dl className="strengths">
      {c.strengths.map(([figure, caption]) => (
        <div key={figure}>
          <dt>{figure}</dt>
          <dd>{caption}</dd>
        </div>
      ))}
    </dl>
  );
}
