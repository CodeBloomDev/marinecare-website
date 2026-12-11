import { testimonial } from "@/data/examples";

export function Testimonial() {
  return (
    <figure className="sampleQuote">
      <figcaption className="eyebrow">{testimonial.label}</figcaption>
      <blockquote>“{testimonial.quote}”</blockquote>
      <p>{testimonial.perspective}</p>
    </figure>
  );
}
