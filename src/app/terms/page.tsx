import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { TERMS_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "Terms, Enrollment & Privacy Policies | KSG India",
  description:
    "Review KSG India's official enrollment eligibility, campus/batch transfer guidelines, fee refund windows, academic integrity rules, and zero-database privacy commitments.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms, Enrollment & Privacy Policies | KSG India",
    description:
      "Aspirant-first institutional governance covering enrollment, refunds, transfers, and privacy protection.",
    url: "/terms",
    type: "website",
  },
};

export default async function TermsPage() {
  return (
    <EditorialPageView
      data={TERMS_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Terms & Policies" },
      ]}
    />
  );
}
