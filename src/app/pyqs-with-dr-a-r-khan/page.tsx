import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { PYQS_KHAN_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "PYQs with Dr. A.R. Khan — 10-Year UPSC Prelims & Mains Decoding",
  description:
    "Decode 10 years of UPSC Civil Services Prelims and Mains previous-year questions (PYQs) with KSG Founder Dr. A.R. Khan to sharpen syllabus focus and answer framing.",
  alternates: {
    canonical: "/pyqs-with-dr-a-r-khan",
  },
  openGraph: {
    title: "PYQs with Dr. A.R. Khan | KSG India",
    description:
      "Ten-year UPSC Prelims and Mains PYQ strategy masterclasses led by Dr. A.R. Khan.",
    url: "/pyqs-with-dr-a-r-khan",
    type: "website",
  },
};

export default async function PyqsWithDrARKhanPage() {
  return (
    <EditorialPageView
      data={PYQS_KHAN_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "PYQs with Dr. A.R. Khan" },
      ]}
    />
  );
}
