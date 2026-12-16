import terms from "./policies/terms.json";
import privacy from "./policies/privacy.json";
import payment from "./policies/payment-refund.json";
import procedures from "./policies/standard-operating-procedures.json";
import { people } from "./company";
import { services } from "./services";
export const policies = {
  terms,
  privacy,
  "payment-refund": payment,
  "standard-operating-procedures": procedures,
};
export const pages: Record<string, [string, string]> = {
  home: [
    "Marine Surveyors & Consultants in Bangladesh",
    "Independent marine surveyors in Bangladesh since 2007. Casualty, H&M/P&I, cargo surveys & regulatory audits across Chattogram, Matarbari, Mongla & Payra.",
  ],
  about: [
    "About Marinecare",
    "Based in Chattogram since 2007, Marinecare provides independent marine surveys and consultancy. Led by two Master Mariners and a former Chief Engineer, we investigate casualties, survey vessel condition, assess cargo damage and conduct regulatory audits in Chattogram, Matarbari, Mongla and Payra. We serve marine insurers, P&I correspondents, brokers, shipowners, charterers, cargo interests and port authorities.",
  ],
  services: [
    "Survey services",
    "Choose the survey or investigation that fits your instruction.",
  ],
  credentials: [
    "Credentials register",
    "Individual professional memberships and the TMN Survey Group network affiliation.",
  ],
  clients: [
    "Clients and instructing firms",
    "Marinecare provides local attendance for international survey firms, correspondents and claims consultants.",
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
