import { Bodoni_Moda, Manrope, Noto_Sans_Devanagari, Tiro_Devanagari_Marathi } from "next/font/google";

/*
 * Font trial (December 2026): Bodoni Moda for headlines and names, Manrope for body text,
 * Tiro Devanagari Marathi for Devanagari headings and Noto Sans Devanagari for Devanagari details.
 * Used on the homepage and the Royal Red & Gold demo only, so it can be compared with
 * Eczar + Mukta (rest of the site) and Cormorant + Great Vibes (other demos) before rolling out.
 */

export const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"], // optical sizing: finer hairlines at headline sizes
  variable: "--font-bodoni",
  display: "swap",
});

export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

// Devanagari files are large; they load only when a page shows Devanagari text (unicode-range), never preloaded.
export const tiroMarathi = Tiro_Devanagari_Marathi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-tiro-mr",
  display: "swap",
  preload: false,
});

export const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-deva",
  display: "swap",
  preload: false,
});

/** The trial stacks: Latin glyphs come from the first font, Devanagari falls through to the second. */
export const trialStacks = {
  serif: `${bodoni.style.fontFamily}, ${tiroMarathi.style.fontFamily}, Georgia, serif`,
  sans: `${manrope.style.fontFamily}, ${notoDevanagari.style.fontFamily}, system-ui, sans-serif`,
};
