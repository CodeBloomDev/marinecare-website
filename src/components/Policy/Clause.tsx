import { cookies } from "@/data/cookies";
import { CookieSettings } from "../CookieConsent/CookieSettings";
import type { Paragraph } from "./Policy.types";

// Turns the words "Cookie settings" into the button that opens them.
function Text({ children }: { children: string }) {
  const label = cookies.settingsInText;
  const [before, after] = children.split(label);
  return (
    <p>
      {before}
      {after !== undefined && <CookieSettings label={label} />}
      {after}
    </p>
  );
}

// A plain paragraph, or a numbered subclause with its own heading.
export function Clause({ item }: { item: Paragraph }) {
  if (typeof item === "string") return <Text>{item}</Text>;
  const [title, text] = item;
  return (
    <>
      <h3>{title}</h3>
      <Text>{text}</Text>
    </>
  );
}
