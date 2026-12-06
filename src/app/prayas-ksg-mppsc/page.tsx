import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { PRAYAS_MPPSC_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "Prayas KSG MPPSC — Bhopal & Indore Classroom & Hybrid Coaching",
  description:
    "Prepare for MPPSC State Services with Prayas KSG MPPSC at Bhopal and Indore campuses — bilingual EN/Hindi batches, MP Special GS, answer writing, and test series.",
  alternates: {
    canonical: "/prayas-ksg-mppsc",
  },
  openGraph: {
    title: "Prayas KSG MPPSC — Bhopal & Indore | KSG India",
    description:
      "Dedicated MPPSC Prelims, Mains Papers I–VI, and Mock Interview preparation at KSG Bhopal and Indore.",
    url: "/prayas-ksg-mppsc",
    type: "website",
  },
};

export default async function PrayasKsgMppscPage() {
  return (
    <EditorialPageView
      data={PRAYAS_MPPSC_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Courses", href: "/courses" },
        { label: "Prayas KSG MPPSC" },
      ]}
    />
  );
}
