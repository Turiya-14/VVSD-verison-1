import "server-only";
import type { ComponentType } from "react";
import type { L3 } from "./demo";

export type CaseStudyMeta = {
  published: boolean;
  couple: L3;
  place: L3;
  /** "YYYY-MM-DD" */
  date: string;
  summary: L3;
  services: string[];
  liveInvite: string | null;
  video: string | null;
  quote: L3 | null;
  cover: string | null;
};

type Module = { default: ComponentType; meta: CaseStudyMeta };

/** One line per case study in content/real-weddings. Imports stay static so the bundler can find them. */
const registry: Record<string, () => Promise<Module>> = {
  "ankush-akanksha": () => import("@content/real-weddings/ankush-akanksha.mdx") as Promise<Module>,
  "zishan-mahin": () => import("@content/real-weddings/zishan-mahin.mdx") as Promise<Module>,
};

export async function getCaseStudies() {
  const all = await Promise.all(Object.entries(registry).map(async ([slug, load]) => ({ slug, ...(await load()) })));
  return all.sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

/** Only case studies the couple has agreed to publish. */
export async function getPublishedCaseStudies() {
  return (await getCaseStudies()).filter((c) => c.meta.published);
}
