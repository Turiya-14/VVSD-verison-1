import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getPublishedCaseStudies } from "@/lib/real-weddings";
import { localePath } from "@/lib/seo";
import { site } from "@/lib/site";
import { getTemplates } from "@/lib/templates";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/invites", priority: 0.9 },
  { path: "/pricing", priority: 0.9 },
  { path: "/how-it-works", priority: 0.7 },
  { path: "/cinematic-videos", priority: 0.7 },
  { path: "/dashboard-demo", priority: 0.6 },
  { path: "/real-weddings", priority: 0.6 },
  { path: "/about", priority: 0.5 },
  { path: "/faq", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/refunds", priority: 0.2 },
];

// Demo invites (/demo/...) are left out on purpose: they are noindex, and each template page is the one to rank.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const templates = await getTemplates();
  const stories = await getPublishedCaseStudies();
  const all = [
    ...pages,
    ...templates.map((tpl) => ({ path: `/invites/${tpl.slug}`, priority: 0.8 })),
    ...stories.map((s) => ({ path: `/real-weddings/${s.slug}`, priority: 0.6 })),
  ];

  return all.map(({ path, priority }) => ({
    url: site.url + localePath(routing.defaultLocale, path),
    priority,
  }));
}
