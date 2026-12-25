import { services } from "./services";

type Cta = {
  title: string;
  text?: string;
  survey?: boolean;
  explore?: boolean;
};

const details =
  "Send the vessel name, port, expected date and the questions you need the survey to address.";

// Closing call to action per page. The surveyor's name follows the surveyors title. "survey" opens the form on Request a Survey. "explore" adds a second button to the services page.
export const ctas: Record<string, Cta> = {
  about: {
    title: "Need an independent surveyor in Bangladesh?",
    text: details,
    survey: true,
    explore: true,
  },
  services: {
    title: "Not sure which survey you need?",
    text: "Tell us about the vessel or cargo, and we will help you choose.",
  },
  service: {
    title: "Need this service?",
    text: details,
    survey: true,
  },
  surveyors: {
    title: "Speak directly to",
    text: "Call, or send a message through our contact page.",
  },
  "ports-and-assignments": {
    title: "Vessel calling at a Bangladesh port?",
    text: details,
    survey: true,
    explore: true,
  },
  contact: {
    title: "Urgent casualty or cargo damage?",
    text: "Do not wait for a reply to the form. Message the duty surveyor on WhatsApp at any hour.",
  },
};

const casualty = services.find((s) => s.slug === "casualty-investigation");

// Home page closing card. The steps give no time frames, on Arnab's instruction.
export const homeCta = {
  photo: "casualty-collision",
  title: "Your vessel is in Bangladesh?\nSo are we.",
  action: "Tell us what you need",
  chat: "Connect through WhatsApp",
  stepsTitle: "What happens next",
  steps: [
    ["You send the instruction", details],
    [
      "We attend",
      "Our surveyor attends at Chattogram, Matarbari, Mongla or Payra.",
    ],
    ["You receive the report", casualty?.receive],
  ],
};
