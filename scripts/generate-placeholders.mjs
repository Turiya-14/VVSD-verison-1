// Generates placeholder art until real previews arrive:
//   public/templates/<slug>.webp  (600x900 card posters, palettes from the 13-styles study)
//   public/og.jpg                 (1200x630 link preview)
// TODO(Viraj): replace every file this script writes with real artwork, then delete the script.
// Run: npm run placeholders
import { mkdirSync } from "node:fs";
import sharp from "sharp";

const W = 600;
const H = 900;

const palettes = {
  "pastel-floral": { ink: "#493E39", bg: "#F7F1E8", a: "#E8B4B8", b: "#B8D0E8", motif: "arch" },
  "royal-red-gold": { ink: "#F0D9A7", bg: "#541E1B", a: "#C9A24A", b: "#C4562A", motif: "lamps" },
  "royal-palace": { ink: "#4C392B", bg: "#FBF0D9", a: "#D9B98C", b: "#8FB3A0", motif: "palace" },
  "vintage-sketch": { ink: "#473A31", bg: "#F2EADD", a: "#473A31", b: "#B9A58C", motif: "sketch" },
  "animated-story": { ink: "#654736", bg: "#FAE4BD", a: "#F2A33A", b: "#C2562B", motif: "door" },
  "luxury-watercolour": { ink: "#393A2E", bg: "#F4EDE0", a: "#D9C7B0", b: "#C7D3C0", motif: "wash" },
  "lavender-aesthetic": { ink: "#604B73", bg: "#F5EBDD", a: "#C8B6E2", b: "#F2C46D", motif: "lanterns" },
  "royal-heritage": { ink: "#E9D4A4", bg: "#15362C", a: "#A63A2B", b: "#E9D4A4", motif: "border" },
  "quirky-couple": { ink: "#3B302B", bg: "#F8D3B8", a: "#E9806E", b: "#F2A33A", motif: "scallop" },
  "mushak-raj": { ink: "#432E25", bg: "#D5E4ED", a: "#D9532B", b: "#9DB4C4", motif: "scroll" },
};

const names = {
  "pastel-floral": "Pastel Floral",
  "royal-red-gold": "Royal Red & Gold",
  "royal-palace": "Royal Palace",
  "vintage-sketch": "Vintage Sketch",
  "animated-story": "Animated Story",
  "luxury-watercolour": "Luxury Watercolour",
  "lavender-aesthetic": "Lavender Aesthetic",
  "royal-heritage": "Royal Heritage",
  "quirky-couple": "Quirky Couple",
  "mushak-raj": "Mushak Raj",
};

const esc = (s) => s.replace(/&/g, "&amp;");

function motif(p) {
  const { a, b, ink } = p;
  switch (p.motif) {
    case "arch":
      return `
        <path d="M90 520 V300 A210 210 0 0 1 510 300 V520" fill="none" stroke="${a}" stroke-width="26" stroke-linecap="round"/>
        ${Array.from({ length: 11 }, (_, i) => {
          const t = Math.PI * (i / 10);
          const x = 300 - 210 * Math.cos(t);
          const y = 300 - 210 * Math.sin(t);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 2 ? 22 : 30}" fill="${i % 2 ? b : a}"/>`;
        }).join("")}
        <circle cx="90" cy="520" r="34" fill="${a}"/><circle cx="510" cy="520" r="34" fill="${b}"/>`;
    case "lamps":
      return [120, 480]
        .map(
          (x) => `
        <path d="M${x - 40} 640 Q${x} 700 ${x + 40} 640 Z" fill="${a}"/>
        <path d="M${x} 560 C${x + 22} 600 ${x + 12} 630 ${x} 636 C${x - 12} 630 ${x - 22} 600 ${x} 560 Z" fill="${b}"/>
        <rect x="${x - 6}" y="700" width="12" height="80" fill="${a}"/>`,
        )
        .join("") +
        `<text x="300" y="560" text-anchor="middle" font-family="Georgia, serif" font-size="170" fill="none" stroke="${a}" stroke-width="3">15</text>`;
    case "palace":
      return `
        <path d="M150 760 V470 Q150 400 220 380 Q300 250 380 380 Q450 400 450 470 V760 Z" fill="${a}" opacity=".85"/>
        <path d="M240 760 V560 A60 60 0 0 1 360 560 V760 Z" fill="${p.bg}"/>
        <circle cx="300" cy="300" r="14" fill="${a}"/>
        <rect x="270" y="760" width="60" height="110" fill="${b}" opacity=".7"/>
        <path d="M80 760 Q90 600 70 520 M520 760 Q510 600 530 520" stroke="${b}" stroke-width="10" fill="none"/>`;
    case "sketch":
      return `
        <path d="M60 80 H540 L560 100 V800 L540 820 H60 L40 800 V100 Z" fill="none" stroke="${a}" stroke-width="2"/>
        <path d="M300 130 V200 M240 200 H360 M250 200 Q300 280 350 200 M230 230 Q300 330 370 230" fill="none" stroke="${a}" stroke-width="2"/>
        ${[240, 270, 300, 330, 360].map((x) => `<path d="M${x} 230 v22" stroke="${a}" stroke-width="2"/>`).join("")}
        <path d="M200 820 Q230 640 260 600 Q280 560 300 600 Q320 560 340 600 Q370 640 400 820" fill="none" stroke="${a}" stroke-width="2"/>`;
    case "door":
      return `
        <path d="M130 820 V360 A170 170 0 0 1 470 360 V820" fill="${b}" opacity=".25"/>
        <path d="M130 820 V360 A170 170 0 0 1 470 360 V820" fill="none" stroke="${b}" stroke-width="14"/>
        ${Array.from({ length: 9 }, (_, i) => `<circle cx="${150 + i * 37.5}" cy="230" r="15" fill="${a}"/>`).join("")}
        ${Array.from({ length: 6 }, (_, i) =>
          Array.from({ length: 2 }, (_, j) =>
            (i + j) % 2 ? "" : `<rect x="${130 + i * 56.6}" y="${760 + j * 30}" width="56.6" height="30" fill="${ink}" opacity=".5"/>`,
          ).join(""),
        ).join("")}`;
    case "wash":
      return `
        <circle cx="160" cy="680" r="190" fill="${a}" opacity=".55"/>
        <circle cx="420" cy="760" r="170" fill="${b}" opacity=".6"/>
        <circle cx="470" cy="180" r="120" fill="${b}" opacity=".4"/>
        ${[140, 200, 250].map((x, i) => `<circle cx="${x}" cy="${640 + i * 30}" r="22" fill="#fff" opacity=".9"/>`).join("")}`;
    case "lanterns":
      return [130, 230, 370, 470]
        .map(
          (x, i) => `
        <path d="M${x} 0 V${110 + (i % 2) * 50}" stroke="${ink}" stroke-width="2"/>
        <rect x="${x - 22}" y="${110 + (i % 2) * 50}" width="44" height="64" rx="16" fill="${b}"/>
        <circle cx="${x}" cy="${142 + (i % 2) * 50}" r="40" fill="${b}" opacity=".25"/>`,
        )
        .join("") +
        `<path d="M120 820 V640 Q300 520 480 640 V820" fill="${a}" opacity=".6"/>`;
    case "border":
      return `
        <rect x="40" y="40" width="520" height="820" fill="none" stroke="${b}" stroke-width="3"/>
        <rect x="58" y="58" width="484" height="784" fill="none" stroke="${a}" stroke-width="10" stroke-dasharray="6 10"/>
        ${Array.from({ length: 5 }, (_, i) => `<path d="M${130 + i * 85} 820 V720 A42 42 0 0 1 ${214 + i * 85 - 84 + 84} 720" fill="none" stroke="${b}" stroke-width="3"/>`).join("")}`;
    case "scallop":
      return `
        <path d="M0 0 H600 V90 ${Array.from({ length: 8 }, (_, i) => `Q${600 - i * 75 - 37.5} 150 ${600 - (i + 1) * 75} 90`).join(" ")} Z" fill="${a}"/>
        <circle cx="420" cy="760" r="46" fill="none" stroke="${ink}" stroke-width="8"/>
        <circle cx="530" cy="760" r="46" fill="none" stroke="${ink}" stroke-width="8"/>
        <path d="M420 760 L460 680 H520 L530 760 M460 680 L450 650" fill="none" stroke="${ink}" stroke-width="8"/>
        ${[80, 140, 200].map((y) => `<circle cx="70" cy="${y + 520}" r="16" fill="${b}"/>`).join("")}`;
    case "scroll":
      return `
        <path d="M0 820 L170 560 L300 760 L420 600 L600 820 Z" fill="${b}"/>
        <path d="M170 560 L200 610 L140 610 Z M420 600 L445 640 L395 640 Z" fill="#fff"/>
        <rect x="170" y="430" width="260" height="120" rx="12" fill="#FBF3E4" stroke="${a}" stroke-width="6"/>
        <circle cx="170" cy="490" r="22" fill="${a}"/><circle cx="430" cy="490" r="22" fill="${a}"/>`;
    default:
      return "";
  }
}

function posterSvg(slug) {
  const p = palettes[slug];
  const textY = p.motif === "lanterns" ? 330 : p.motif === "border" ? 330 : 380;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${p.bg}"/>
  ${motif(p)}
  <text x="300" y="${textY}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="30" letter-spacing="6" fill="${p.ink}">SHUBH VIVAH</text>
  <text x="300" y="${textY + 64}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="46" font-style="italic" fill="${p.ink}">${esc(names[slug])}</text>
  <text x="300" y="${H - 34}" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" letter-spacing="3" fill="${p.ink}" opacity=".75">SAMPLE PREVIEW · VIVAH SANDESH</text>
</svg>`;
}

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#8C1D40"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="#C9A24A" stroke-width="2"/>
  <rect x="40" y="40" width="1120" height="550" fill="none" stroke="#C9A24A" stroke-width="1" opacity=".6"/>
  <text x="90" y="250" font-family="Georgia, serif" font-size="92" fill="#F6F9F8">Vivah Sandesh</text>
  <text x="92" y="330" font-family="Georgia, serif" font-size="36" font-style="italic" fill="#E8B4B8">Your wedding invite, designed, sent and tracked</text>
  <text x="92" y="420" font-family="Arial, sans-serif" font-size="28" fill="#F6F9F8" opacity=".9">WhatsApp invites · Reminders · RSVP · English and मराठी</text>
  <text x="92" y="520" font-family="Arial, sans-serif" font-size="26" letter-spacing="4" fill="#C9A24A">VIVAHSANDESH.COM</text>
</svg>`;

mkdirSync("public/templates", { recursive: true });
for (const slug of Object.keys(palettes)) {
  await sharp(Buffer.from(posterSvg(slug))).webp({ quality: 82 }).toFile(`public/templates/${slug}.webp`);
}
// The real logo mark (built by npm run brand) sits top right on the link preview.
const mark = await sharp("public/brand/logo-mark.png").resize({ height: 190 }).toBuffer();
await sharp(Buffer.from(ogSvg))
  .composite([{ input: mark, left: 930, top: 70 }])
  .jpeg({ quality: 86 })
  .toFile("public/og.jpg");
console.log(`Wrote ${Object.keys(palettes).length} posters and og.jpg`);
