import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Template } from "./template-types";

const dir = path.join(process.cwd(), "content", "templates");

/** All template records from /content/templates/*.json, in catalogue order. */
export async function getTemplates(): Promise<Template[]> {
  "use cache";
  return readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(path.join(dir, f), "utf8")) as Template)
    .sort((a, b) => a.order - b.order);
}

export async function getTemplatesByTradition(tradition: string, limit = 4) {
  const all = await getTemplates();
  return all.filter((t) => t.traditions.includes(tradition as Template["traditions"][number])).slice(0, limit);
}
