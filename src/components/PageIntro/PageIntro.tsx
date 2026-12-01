export function PageIntro({ title, description }: { title: string; description: string }) {
  return <section className="page-hero"><div className="container"><h1>{title}</h1><p>{description}</p></div></section>;
}
