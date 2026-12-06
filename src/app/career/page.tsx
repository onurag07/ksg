import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { CAREER_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "Careers at KSG India — UPSC Faculty, Academic Mentors & Evaluators",
  description:
    "Explore UPSC GS & Optional faculty, PMP academic mentor, AWSDP+ copy evaluator, and campus counselor openings across 8 KSG India centers and KOL Online.",
  alternates: {
    canonical: "/career",
  },
  openGraph: {
    title: "Careers at KSG India — Academic & Mentorship Openings",
    description:
      "Join Dr. A.R. Khan's academic team as UPSC Faculty, PMP Mentor, AWSDP+ Evaluator, or Campus Counselor.",
    url: "/career",
    type: "website",
  },
};

export default async function CareerPage() {
  return (
    <EditorialPageView
      data={CAREER_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Career" },
      ]}
    />
  );
}
