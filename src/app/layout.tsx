import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  SITE_URL,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/seo/schema";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KSG India | UPSC & IAS Coaching — Khan Study Group",
    template: "%s | KSG India",
  },
  description:
    "Khan Study Group (KSG India) UPSC Civil Services coaching: GS Foundation & CSAT, Advance Foundation (AFC), KSG Online Learning (KOL), PMP Mentorship, AWSDP+, and multi-city centers.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "KSG India | UPSC & IAS Coaching — Khan Study Group",
    description:
      "Khan Study Group (KSG India) UPSC Civil Services coaching: GS Foundation & CSAT, Advance Foundation (AFC), KSG Online Learning (KOL), PMP Mentorship, AWSDP+, and multi-city centers.",
    url: "/",
    siteName: "KSG India",
    locale: "en_IN",
    type: "website",
    images: ["/images/site/ksg-logo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "KSG India | UPSC & IAS Coaching — Khan Study Group",
    description:
      "Khan Study Group (KSG India) UPSC Civil Services coaching: GS Foundation & CSAT, Advance Foundation (AFC), KSG Online Learning (KOL), PMP Mentorship, AWSDP+, and multi-city centers.",
    images: ["/images/site/ksg-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/images/icons/favicon.png",
    shortcut: "/images/icons/favicon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <JsonLd data={[buildOrganizationSchema(), buildWebsiteSchema()]} />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
