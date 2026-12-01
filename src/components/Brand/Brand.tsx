import Image from "next/image";
import logo from "../../../marinecare-brand-asset/logo-cropped.png";
import footerLogo from "../../../marinecare-brand-asset/logo-footer.png";
import { brandTitle } from "../../../marinecare-brand-asset/brandCopy";

export function Brand({ light = false }: { light?: boolean }) {
  return <Image src={light ? footerLogo : logo} alt={brandTitle} style={{ width: "100%", height: "auto", display: "block" }} />;
}
