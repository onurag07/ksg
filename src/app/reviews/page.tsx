import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { REVIEWS_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "Student Reviews & Topper Feedback — UPSC CSE Rankers | KSG India",
  description:
    "Read verified feedback from KSG India UPSC CSE toppers including AIR 1, AIR 3, and AIR 5 alongside GSFC, PMP, AWSDP+, and KOL Online cohort students.",
  alternates: {
    canonical: "/reviews",
  },
  openGraph: {
    title: "Student Reviews & Topper Feedback | KSG India",
    description:
      "Verified UPSC Civil Services topper reflections and student reviews across KSG campuses and KOL Online.",
    url: "/reviews",
    type: "website",
  },
};

export default async function ReviewsPage() {
  return (
    <EditorialPageView
      data={REVIEWS_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Results", href: "/results" },
        { label: "Student Reviews" },
      ]}
    />
  );
}
