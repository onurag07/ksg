import type { Metadata } from "next";
import { EditorialPageView } from "@/components/ksg/EditorialPageView";
import { CBOP_DATA } from "@/lib/data/seed/footer-pages";

export const metadata: Metadata = {
  title: "CBOP — Current Based Optional Programme | KSG India",
  description:
    "Upgrade your UPSC Optional score with KSG CBOP (Current Based Optional Programme) offering contemporary case linkage and evaluated tests for PSIR, Sociology, Geography, and History.",
  alternates: {
    canonical: "/cbop",
  },
  openGraph: {
    title: "CBOP — Current Based Optional Programme | KSG India",
    description:
      "Optional enrichment linking contemporary developments, scholarly debates, and 48-hour evaluated tests for PSIR, Sociology, Geography, and History.",
    url: "/cbop",
    type: "website",
  },
};

export default async function CbopPage() {
  return (
    <EditorialPageView
      data={CBOP_DATA}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Courses", href: "/courses" },
        { label: "CBOP" },
      ]}
    />
  );
}
