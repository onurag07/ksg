import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { MAINS_2025_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "Mains 2025 — AWSDP+ Answer Writing & 48-Hour Evaluation",
  description:
    "Master UPSC Civil Services Mains 2025 with KSG AWSDP+ daily answer writing, 48-hour copy evaluation, GS Papers I–IV enrichment, and Essay strategy.",
  alternates: {
    canonical: "/mains-2025",
  },
  openGraph: {
    title: "Mains 2025 — AWSDP+ Answer Writing | KSG India",
    description:
      "Daily UPSC Mains answer writing, 48-hour evaluated feedback, and GS I–IV + Essay workshops.",
    url: "/mains-2025",
    type: "website",
  },
};

export default async function Mains2025Page() {
  return (
    <EditorialPageView
      data={MAINS_2025_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Test Series", href: "/test-series" },
        { label: "Mains 2025" },
      ]}
    />
  );
}
