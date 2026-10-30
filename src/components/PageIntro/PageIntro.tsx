export function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <section className="page-hero"><div className="container"><div className="eyebrow">{label}</div><h1>{title}</h1><p>{description}</p></div></section>;
}
