import { office, phoneUrl, chatUrl } from "@/data/office";
import { copy as c } from "@/data/copy";
export function Contacts() {
  return (
    <aside className="panel">
      <h2>{c.urgent}</h2>
      {office.phones.map((n) => (
        <p key={n}>
          <a href={phoneUrl(n)}>{n}</a> · <a href={chatUrl(n)}>{c.chat}</a>
        </p>
      ))}
      <h3>{c.email}</h3>
      {office.emails.map((e) => (
        <p key={e}>
          <a href={"mailto:" + e}>{e}</a>
        </p>
      ))}
      <h3>{c.office}</h3>
      <p>{office.address}</p>
    </aside>
  );
}
