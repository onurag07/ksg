import type { CourseProgram } from "@/lib/ksg/schemas";

export const SITE_URL = "https://www.ksgindia.com";

const SOCIAL_PROFILES = [
  "https://www.youtube.com/@ksg_ias",
  "https://t.me/ksgindia",
  "https://www.instagram.com/ksg_ias/",
  "https://www.facebook.com/KSGIAS",
  "https://x.com/KSG_IAS",
  "https://www.linkedin.com/company/ksg-india/",
] as const;

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org" as const,
    "@type": "EducationalOrganization" as const,
    name: "KSG India (Khan Study Group)",
    url: SITE_URL,
    logo: `${SITE_URL}/images/site/logo.png`,
    foundingDate: "2008",
    founder: {
      "@type": "Person" as const,
      name: "Dr. A.R. Khan",
    },
    telephone: "+91-9654376543",
    email: "khanstudygroup@gmail.com",
    contactPoint: {
      "@type": "ContactPoint" as const,
      telephone: "+91-9654376543",
      email: "khanstudygroup@gmail.com",
      contactType: "admissions & counseling",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [...SOCIAL_PROFILES],
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org" as const,
    "@type": "WebSite" as const,
    name: "KSG India",
    url: SITE_URL,
    inLanguage: ["en-IN", "hi-IN"],
  };
}

export function buildCourseSchema(course: CourseProgram) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "Course" as const,
    name: course.title,
    courseCode: course.code,
    description: course.summary,
    provider: {
      "@type": "EducationalOrganization" as const,
      name: "KSG India",
      sameAs: SITE_URL,
    },
    offers: {
      "@type": "Offer" as const,
      price: course.feeInr,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/courses/${course.slug}`,
    },
  };
}

export function buildBranchSchema(center: {
  id: string;
  name?: string;
  branchName?: string;
  city: string;
  address: string;
  phone: string;
  whatsapp?: string;
}) {
  const displayName = center.name ?? center.branchName ?? `KSG India — ${center.city}`;

  return {
    "@context": "https://schema.org" as const,
    "@type": "LocalBusiness" as const,
    name: displayName,
    url: `${SITE_URL}/centers/${center.id}`,
    telephone: center.phone,
    address: {
      "@type": "PostalAddress" as const,
      streetAddress: center.address,
      addressLocality: center.city,
      addressCountry: "IN",
    },
  };
}

export function buildFaqSchema(
  faqs: Array<{ question?: string; title?: string; answer?: string; body?: string }>,
) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "FAQPage" as const,
    mainEntity: faqs.map((item) => ({
      "@type": "Question" as const,
      name: item.question ?? item.title ?? "",
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: item.answer ?? item.body ?? "",
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org" as const,
    "@type": "BreadcrumbList" as const,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem" as const,
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
