import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { PT_SHALA_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "PT Shala — Daily Prelims Micro-Tests & Nitya Parikshan",
  description:
    "Practice UPSC Prelims daily with KSG PT Shala and Nitya Parikshan micro-tests, CSAT comprehension checkpoints, and live analytics on ksglive.com.",
  alternates: {
    canonical: "/pt-shala",
  },
  openGraph: {
    title: "PT Shala — Daily Prelims Micro-Tests | KSG India",
    description:
      "Daily Nitya Parikshan micro-tests, subject-wise Prelims MCQs, and CSAT drills on KSG Live.",
    url: "/pt-shala",
    type: "website",
  },
};

export default async function PtShalaPage() {
  return (
    <EditorialPageView
      data={PT_SHALA_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Programs", href: "/courses" },
        { label: "PT Shala" },
      ]}
    />
  );
}
