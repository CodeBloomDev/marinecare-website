import type { Metadata } from "next";
import { Header } from "@/components/Header/Header";
import { Footer } from "@/components/Footer/Footer";
import { office } from "@/data/office";
import "@/theme/base.css";
import "@/theme/navigation.css";
import "@/theme/hero.css";
import "@/theme/footer.css";
import "@/theme/directory.css";
import "@/theme/ports.css";
import "@/theme/port-labels.css";
import "@/theme/port-motion.css";
import "@/theme/port-small.css";
import "@/theme/service-photos.css";
import "@/theme/album-cover.css";
import "@/theme/album.css";
import "@/theme/album-photo.css";
import "@/theme/content.css";
import "@/theme/forms.css";
import "@/theme/office-contacts.css";
import "@/theme/contact-links.css";
import "@/theme/company.css";
import "@/theme/home-cta.css";
import "@/theme/home-cta-steps.css";
import "@/theme/policy.css";
import "@/theme/profile.css";
import "@/theme/service-page.css";
import "@/theme/tmn.css";
import "@/theme/tablet.css";
import "@/theme/mobile.css";
import "@/theme/not-found.css";
import "@/theme/scroll-motion.css";
import "@/theme/print.css";
import { ContactBar } from "@/components/ContactBar/ContactBar";
import { CookieConsent } from "@/components/CookieConsent/CookieConsent";
import { Reveal } from "@/components/Reveal/Reveal";
import { Tracking } from "@/components/Tracking/Tracking";
import { social } from "@/data/social";
import { pages } from "@/data/pages";
import "@/theme/contact-controls.css";
import "@/theme/header-refinement.css";
import "@/theme/header-brand.css";
import "@/theme/cookies.css";
export const viewport = { themeColor: "#0b3c5d" };
export const metadata: Metadata = {
  metadataBase: new URL(office.url),
  ...social(pages.home[0] + " | MARINECARE", pages.home[1], "/"),
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <body>
        <CookieConsent />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ContactBar />
        <Reveal />
        <Tracking />
      </body>
    </html>
  );
}
