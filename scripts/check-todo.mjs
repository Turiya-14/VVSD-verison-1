// Lists launch blockers: TODO markers in code and content, and empty values in src/lib/site.ts.
// Run: npm run check:todo
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const roots = ["src", "content", "messages", "scripts"];
const hits = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|mjs|json|css|svg|mdx)$/.test(name)) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        if (/TODO/.test(line) && !p.endsWith("check-todo.mjs")) hits.push(`${p}:${i + 1}  ${line.trim()}`);
      });
    }
  }
}
roots.forEach(walk);

const site = readFileSync("src/lib/site.ts", "utf8");
const empty = [...site.matchAll(/^\s+(\w+): null/gm)].map((m) => m[1]);

console.log(`TODO markers (${hits.length}):\n` + hits.map((h) => "  " + h).join("\n"));
console.log(`\nMissing business details in src/lib/site.ts: ${empty.join(", ") || "none"}`);
console.log(`WHATSAPP_NUMBER: ${process.env.WHATSAPP_NUMBER ? "set (overrides site.ts)" : "not set, using the number in src/lib/site.ts"}`);
