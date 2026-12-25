// Unseen, but in the HTML: without it, bots that strip tags read two values as one.
export function Separator() {
  return <span hidden>, </span>;
}

export function ContactLinks({
  values,
  to,
}: {
  values: string[];
  to: (value: string) => string;
}) {
  return (
    <ul className="contactLinks">
      {values.map((value) => (
        <li key={value}>
          {" "}
          <a href={to(value)}>{value}</a>
          <Separator />
        </li>
      ))}
    </ul>
  );
}
