import type { MetadataRoute } from "next";
import { catalog } from "@/lib/stream.server";

// Sitemap is scoped to this site's canonical origin. The stream.* host of
// the IPTV panel is a separate service and stays out of the sitemap.
const ORIGIN = "https://playbeat.live";

const pages: {
  path: string;
  frequency: "daily" | "weekly" | "monthly";
  priority: number;
}[] = [
  { path: "/", frequency: "daily", priority: 1 },
  { path: "/live-tv", frequency: "daily", priority: 0.9 },
  { path: "/movies", frequency: "weekly", priority: 0.8 },
  { path: "/series", frequency: "weekly", priority: 0.8 },
  { path: "/sports", frequency: "daily", priority: 0.8 },
  { path: "/news", frequency: "daily", priority: 0.8 },
  { path: "/countries", frequency: "weekly", priority: 0.7 },
  { path: "/about", frequency: "monthly", priority: 0.5 },
  { path: "/content-policy", frequency: "monthly", priority: 0.4 },
  { path: "/dmca", frequency: "monthly", priority: 0.4 },
  { path: "/privacy-policy", frequency: "monthly", priority: 0.4 },
  { path: "/terms", frequency: "monthly", priority: 0.4 },
];

// These categories already have dedicated pages. Avoid duplicate listings.
const dedicatedCategories = new Set(["movies", "series", "sports", "news"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const catalogDate = new Date(catalog.meta.generatedAt);
  const lastModified = Number.isNaN(catalogDate.getTime())
    ? undefined
    : catalogDate;

  const staticEntries: MetadataRoute.Sitemap = pages.map(
    ({ path, frequency, priority }) => ({
      url: new URL(path, ORIGIN).toString(),
      changeFrequency: frequency,
      priority,
    }),
  );

  const categoryEntries: MetadataRoute.Sitemap = catalog.categories
    .filter((category) => !dedicatedCategories.has(category.id))
    .map((category) => ({
      url: `${ORIGIN}/category/${encodeURIComponent(category.id)}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

  return [...staticEntries, ...categoryEntries];
}
