import { caseStudy, testimonial } from "./examples";
import terms from "./policies/terms.json";
import privacy from "./policies/privacy.json";
import payment from "./policies/payment-refund.json";
import { people } from "./company";
import { services } from "./services";
import refund from "./policies/refund.json";
export const policies = { terms, privacy, "payment-refund": payment, refund };
export const pages: Record<string, [string, string]> = {
  home: [
    "Independent marine surveys in Bangladesh",
    "Master Mariner-led marine surveys, casualty investigation and cargo inspections across four Bangladesh ports.",
  ],
  about: [
    "About Marinecare",
    "An independent marine survey and consultancy practice based in Chattogram, Bangladesh.",
  ],
  services: [
    "Survey services",
    "Choose the survey or investigation that fits your instruction.",
  ],
  surveyors: [
    "Principal surveyors",
    "Meet the Master Mariners and former Chief Engineer responsible for Marinecare’s work.",
  ],
  credentials: [
    "Credentials register",
    "Professional memberships, network affiliation and appointments awaiting verification.",
  ],
  clients: [
    "Clients and instructing firms",
    "Marinecare provides local attendance for international survey firms, correspondents and claims consultants.",
  ],
  [testimonial.path]: [testimonial.title, testimonial.summary],
  [caseStudy.path]: [caseStudy.title, caseStudy.summary],
  testimonials: [
    "Testimonials",
    "A sample of the feedback a claims handler might give after a cargo survey.",
  ],
  "case-studies": [
    "Case studies",
    "An illustrative cargo survey, from the insurer’s first question to the evidence gathered on the quay.",
  ],
  assignments: [
    "Selected assignments",
    "Photographs from Marinecare’s assignment archive.",
  ],
  coverage: [
    "Port coverage",
    "Our Chattogram office coordinates attendance at four ports in Bangladesh.",
  ],
  equipment: [
    "Survey equipment",
    "Field equipment used to record vessel and cargo condition.",
  ],
  contact: [
    "Contact us",
    "Call the duty surveyor at any hour, send a message or request a survey.",
  ],
  ...Object.fromEntries(
    Object.entries(policies).map(([k, v]) => [
      k,
      [v.title, v.title + " for Marinecare clients. Draft for approval."],
    ]),
  ),
  ...Object.fromEntries(
    services.map((s) => ["services/" + s.slug, [s.title, s.description]]),
  ),
  ...Object.fromEntries(
    people.map((p) => [
      "surveyors/" + p.slug,
      [p.name, p.role + " at Marinecare in Bangladesh."],
    ]),
  ),
};
export const href = (key: string) => (key === "home" ? "/" : "/" + key + "/");
