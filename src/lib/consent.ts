// The visitor's cookie choice, kept in this browser for six calendar months from the last decision.
export const purposes = ["analytics", "advertising"] as const;
export type Purpose = (typeof purposes)[number];
export type Choice = Record<Purpose, boolean>;

export const everything: Choice = { analytics: true, advertising: true };
export const nothing: Choice = { analytics: false, advertising: false };

export const storageKey = "mc_consent";
const months = 6;

export function expiry(decided: number) {
  const date = new Date(decided);
  const day = date.getDate();
  date.setMonth(date.getMonth() + months);
  // Six months after 31 August is the last day of February, not 3 March.
  if (date.getDate() !== day) date.setDate(0);
  return date.getTime();
}

// Anything missing, altered or expired counts as no choice.
export function parseChoice(raw: string | null, now = Date.now()) {
  try {
    const { analytics, advertising, decided } = JSON.parse(raw ?? "");
    const valid =
      typeof analytics === "boolean" &&
      typeof advertising === "boolean" &&
      typeof decided === "number" &&
      decided <= now &&
      now < expiry(decided);
    return valid ? ({ analytics, advertising } as Choice) : null;
  } catch {
    return null;
  }
}

// Browsers that block storage throw here. Tracking then stays off.
export function readChoice() {
  try {
    return parseChoice(localStorage.getItem(storageKey));
  } catch {
    return null;
  }
}

export function writeChoice(choice: Choice) {
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({ ...choice, decided: Date.now() }),
    );
  } catch {}
}
