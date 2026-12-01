import Image from "next/image";
import logo from "../../../marinecare-brand-asset/logo-cropped.png";
import { brandTitle } from "../../../marinecare-brand-asset/brandCopy";

export function Brand() {
  return <Image src={logo} alt={brandTitle} style={{ width: "100%", height: "auto", display: "block" }} />;
}
