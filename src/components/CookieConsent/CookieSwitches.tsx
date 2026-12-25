import { cookies as c } from "@/data/cookies";
import { purposes, type Choice } from "@/lib/consent";

type Props = { choice: Choice; onChange: (choice: Choice) => void };

export function CookieSwitches({ choice, onChange }: Props) {
  const [essential, essentialUse] = c.essential;
  return (
    <div className="cookieSwitches">
      <div>
        <strong>{essential}</strong>
        <span>{c.always}</span>
        <p>{essentialUse}</p>
      </div>
      {purposes.map((purpose, i) => (
        <label key={purpose}>
          <strong>{c[purpose][0]}</strong>
          <input
            type="checkbox"
            role="switch"
            autoFocus={i === 0}
            checked={choice[purpose]}
            onChange={({ target }) =>
              onChange({ ...choice, [purpose]: target.checked })
            }
          />
          <p>{c[purpose][1]}</p>
        </label>
      ))}
    </div>
  );
}
