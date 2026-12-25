"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { applyChoice, track } from "@/lib/tracking";
import { contactMethod } from "@/lib/trackingEvents";

// Every phone, WhatsApp and email link on the site is a plain link, so one listener covers them all.
function onClick({ target }: MouseEvent) {
  const link = (target as Element).closest<HTMLAnchorElement>("a[href]");
  const method = link && contactMethod(link.href);
  if (method) track("contact_click", { method });
}

export function Tracking() {
  const path = usePathname();
  useEffect(applyChoice, [path]);
  useEffect(() => {
    document.addEventListener("click", onClick, true);
    // A choice that expired or was cleared meanwhile also stops the tags' closing message.
    addEventListener("pagehide", applyChoice);
    return () => {
      document.removeEventListener("click", onClick, true);
      removeEventListener("pagehide", applyChoice);
    };
  }, []);
  return null;
}
