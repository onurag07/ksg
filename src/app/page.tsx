import type { Metadata } from "next";
import {
  HomeCounselingStrip,
  HomeCurrentAffairsSection,
  HomeHeroSection,
  HomeMethodologySection,
  HomeProgramsSection,
  HomeStatsSection,
  HomeToppersSection,
} from "@/components/ksg/HomeSections";
import {
  filterCenters,
  getAllCourses,
  getFeaturedToppers,
  getLatestCurrentAffairs,
} from "@/lib/ksg/queries";

export const metadata: Metadata = {
  title: "IAS Coaching for UPSC Civil Services Preparation",
  description:
    "Prepare for the UPSC Civil Services Examination with KSG India (Khan Study Group) under the mentorship of Dr. A.R. Khan across GS Foundation, AFC, KOL Online, PMP, and AWSDP+.",
};

export default function HomePage() {
  const courses = getAllCourses();
  const toppers = getFeaturedToppers();
  const centers = filterCenters();
  const currentAffairs = getLatestCurrentAffairs();

  return (
    <>
      <HomeHeroSection />
      <HomeStatsSection />
      <HomeProgramsSection courses={courses} />
      <HomeMethodologySection />
      <HomeToppersSection toppers={toppers} />
      <HomeCurrentAffairsSection briefs={currentAffairs} />
      <HomeCounselingStrip centers={centers} />
    </>
  );
}
