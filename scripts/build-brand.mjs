// Builds every logo file the site uses from the master logo, assets/brand/logo-source.webp
// (1280x1280, off-white mark on maroon #8C1D40). Run: npm run brand
import sharp from "sharp";

const SRC = "assets/brand/logo-source.webp";

// Square tiles: favicon, Apple touch icon, structured-data logo.
await sharp(SRC).resize(512, 512).png().toFile("src/app/icon.png");
await sharp(SRC).resize(180, 180).png().toFile("src/app/apple-icon.png");
await sharp(SRC).resize(512, 512).png().toFile("public/logo.png");

// Transparent mark for dark surfaces: alpha comes from brightness (maroon -> 0, off-white -> 255).
const meta = await sharp(SRC).metadata();
const lum = await sharp(SRC).grayscale().raw().toBuffer();
// Measure the background from the image itself (top-left corner), with a little headroom for compression noise.
const bgL = lum[0] + 6;
const alpha = Buffer.alloc(lum.length);
for (let i = 0; i < lum.length; i++) {
  alpha[i] = Math.max(0, Math.min(255, Math.round(((lum[i] - bgL) / (248 - bgL)) * 255)));
}
const rgba = Buffer.alloc(lum.length * 4);
for (let i = 0; i < lum.length; i++) {
  rgba[i * 4] = 0xf6;
  rgba[i * 4 + 1] = 0xf9;
  rgba[i * 4 + 2] = 0xf8;
  rgba[i * 4 + 3] = alpha[i];
}
await sharp(rgba, { raw: { width: meta.width, height: meta.height, channels: 4 } })
  .trim({ threshold: 1 })
  .resize({ height: 240 })
  .png()
  .toFile("public/brand/logo-mark.png");

const m = await sharp("public/brand/logo-mark.png").metadata();
console.log(`icon.png, apple-icon.png, logo.png and brand/logo-mark.png (${m.width}x${m.height}) written`);
