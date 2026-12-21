import type { people } from "@/data/company";
import { copy as c } from "@/data/copy";

// Key experience figures, shown on profile pages and surveyor cards.
export function Facts({ person }: { person: (typeof people)[number] }) {
  return (
    <dl className="facts">
      <div>
        <dt>{c.atSea}</dt>
        <dd>{person.atSea}</dd>
      </div>
      {person.surveying && (
        <div>
          <dt>{c.surveying}</dt>
          <dd>{person.surveying}</dd>
        </div>
      )}
    </dl>
  );
}
