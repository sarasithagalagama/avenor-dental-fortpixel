import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { DENTAL_SERVICES } from "@/data/services";
import { DOCTORS } from "@/data/doctors";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/doctors",
    "/patient-care",
    "/clinic",
    "/appointments",
    "/journal",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = DENTAL_SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const doctorRoutes = DOCTORS.map((d) => ({
    url: `${base}/doctors/${d.slug}`,
    lastModified: new Date(),
  }));

  const journalRoutes = JOURNAL_ARTICLES.map((a) => ({
    url: `${base}/journal/${a.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...doctorRoutes, ...journalRoutes];
}
