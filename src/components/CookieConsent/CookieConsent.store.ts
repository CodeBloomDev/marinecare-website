import {
  readChoice,
  storageKey,
  writeChoice,
  type Choice,
} from "@/lib/consent";
import { applyChoice } from "@/lib/tracking";

export type View = "closed" | "banner" | "preferences";

let view: View | undefined;
let opener: Element | null = null;
const listeners = new Set<() => void>();

function show(next: View) {
  view = next;
  listeners.forEach((listener) => listener());
}
const fromChoice = (): View => (readChoice() ? "closed" : "banner");

export const getView = () => (view ??= fromChoice());

// Follows a choice made in another tab, or on another page before going back to this one.
function refresh() {
  applyChoice();
  show(fromChoice());
}
// The key is null when the whole storage was cleared.
const onStorage = ({ key }: StorageEvent) =>
  (key === storageKey || key === null) && refresh();
const onReturn = (event: PageTransitionEvent) => event.persisted && refresh();

export function subscribe(listener: () => void) {
  listeners.add(listener);
  addEventListener("storage", onStorage);
  addEventListener("pageshow", onReturn);
  return () => {
    listeners.delete(listener);
    removeEventListener("storage", onStorage);
    removeEventListener("pageshow", onReturn);
  };
}

export function openPreferences() {
  opener ??= document.activeElement;
  show("preferences");
}

// Closing without a choice grants nothing. The banner is back on the next page load.
export function close() {
  show("closed");
  if (opener instanceof HTMLElement) opener.focus();
  opener = null;
}

export function save(choice: Choice) {
  writeChoice(choice);
  applyChoice();
  close();
}
