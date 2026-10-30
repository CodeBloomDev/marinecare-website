import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "MarineCare | Marine Surveyors in Bangladesh", template: "%s | MarineCare" },
  description: "Independent marine surveying, inspection and consultancy in Bangladesh.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></body></html>;
}
