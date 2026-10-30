import { brandPaths } from "../../../marinecare-brand-asset/brandPaths";
import { brandTitle } from "../../../marinecare-brand-asset/brandCopy";

export function Brand() {
  return <svg viewBox="35 140 915 168" role="img" aria-label={brandTitle}>
    <path d={brandPaths.navy} fill="var(--color-logo-navy)" fillRule="evenodd" />
    <path d={brandPaths.blue} fill="var(--color-logo-blue)" fillRule="evenodd" />
    <path d={brandPaths.caption} fill="var(--color-logo-caption)" fillRule="evenodd" />
  </svg>;
}
