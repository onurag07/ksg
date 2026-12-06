import type { MetadataRoute } from "next";
import { SEED_CENTERS } from "@/lib/data/seed/centers";
import { BLOG_CATEGORY_SLUGS } from "@/lib/data/seed/editorial";
import { getAllCourses } from "@/lib/ksg/queries";
import { SITE_URL } from "@/lib/seo/schema";

const UPSC_HUB_TOPICS = [
  "syllabus",
  "book-list",
  "prelims",
  "mains",
  "interviews",
  "notification",
  "pyqs",
] as const;

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "daily", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/dr-khan", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about/media-coverage", changeFrequency: "monthly", priority: 0.7 },
  { path: "/courses", changeFrequency: "weekly", priority: 0.9 },
  { path: "/test-series", changeFrequency: "weekly", priority: 0.9 },
  { path: "/centers", changeFrequency: "weekly", priority: 0.9 },
  { path: "/results", changeFrequency: "monthly", priority: 0.9 },
  { path: "/upsc-hub", changeFrequency: "weekly", priority: 0.8 },
  { path: "/current-affairs", changeFrequency: "daily", priority: 0.9 },
  { path: "/current-affairs/current-connect", changeFrequency: "daily", priority: 0.8 },
  { path: "/admissions", changeFrequency: "weekly", priority: 0.9 },
  { path: "/admissions/fee-structure", changeFrequency: "monthly", priority: 0.8 },
  { path: "/admissions/pay-fees", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pt-shala", changeFrequency: "weekly", priority: 0.8 },
  { path: "/mains-2025", changeFrequency: "weekly", priority: 0.8 },
  { path: "/pyqs-with-dr-a-r-khan", changeFrequency: "weekly", priority: 0.8 },
  { path: "/career", changeFrequency: "monthly", priority: 0.6 },
  { path: "/prayas-ksg-mppsc", changeFrequency: "weekly", priority: 0.8 },
  { path: "/reviews", changeFrequency: "monthly", priority: 0.7 },
  { path: "/cbop", changeFrequency: "weekly", priority: 0.8 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  const lastModified = new Date();

  const addEntry = (
    path: string,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
    priority: number,
  ) => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = `${SITE_URL}${normalizedPath}`;
    if (!entries.has(url)) {
      entries.set(url, {
        url,
        lastModified,
        changeFrequency,
        priority,
      });
    }
  };

  for (const route of STATIC_ROUTES) {
    addEntry(route.path, route.changeFrequency, route.priority);
  }

  for (const course of getAllCourses()) {
    addEntry(`/courses/${course.slug}`, "weekly", 0.9);
  }

  for (const center of SEED_CENTERS) {
    addEntry(`/centers/${center.id}`, "monthly", 0.8);
    for (const alias of center.aliases ?? []) {
      addEntry(`/centers/${alias}`, "monthly", 0.8);
    }
  }
  addEntry("/centers/delhi-rajendra-nagar", "monthly", 0.8);

  for (const topic of UPSC_HUB_TOPICS) {
    addEntry(`/upsc-hub/${topic}`, "weekly", 0.8);
  }

  for (const category of BLOG_CATEGORY_SLUGS) {
    addEntry(`/blog/${category}`, "weekly", 0.7);
  }

  return Array.from(entries.values());
}
