type Cta = { title: string; text?: string; survey?: boolean };

const details =
  "Send the vessel name, port, expected date and the questions you need the survey to address.";

// Closing call to action per page. The surveyor's name follows the surveyors title. "survey" opens the form on Request a Survey.
export const ctas: Record<string, Cta> = {
  home: {
    title: "For International Survey Networks, Brokers & Claim Consultants",
  },
  about: {
    title: "Need an independent surveyor in Bangladesh?",
    text: details,
    survey: true,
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
  coverage: {
    title: "Vessel calling at a Bangladesh port?",
    text: details,
    survey: true,
  },
  contact: {
    title: "Urgent casualty or cargo damage?",
    text: "Do not wait for a reply to the form. Message the duty surveyor on WhatsApp at any hour.",
  },
};
