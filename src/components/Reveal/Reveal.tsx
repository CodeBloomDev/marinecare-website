"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { revealOnScroll } from "./Reveal.utils";

export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const main = document.getElementById("main");
    return main ? revealOnScroll(main) : undefined;
  }, [path]);
  return null;
}
