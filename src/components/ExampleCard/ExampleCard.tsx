import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { href } from "@/data/pages";

type Props = {
  entry: {
    path: string;
    label: string;
    title: string;
    summary: string;
    action: string;
  };
};

export function ExampleCard({ entry }: Props) {
  return (
    <Link className="exampleCard" href={href(entry.path)}>
      <span className="eyebrow">{entry.label}</span>
      <h2>{entry.title}</h2>
      <p>{entry.summary}</p>
      <span className="exampleAction">
        {entry.action}
        <ArrowRight aria-hidden />
      </span>
    </Link>
  );
}
