// Builds the site's brand files from the confirmed logo pack (THE ALFIE UPDATED/LOGOS).
// Run from the repo root: node scripts/prepare-brand.mjs ["<path to LOGOS folder>"]
// - public/brand/alfie-alsh-stacked-green.svg : The ALFIE ALSH stacked, white background and
//   clear-space margin removed (spacing is handled in CSS instead).
// - public/brand/founding-partners-green.png  : the official founding-partner lock-up, untouched
//   apart from trimming and resizing. Never rebuild this from separate partner logos.
// - src/app/icon.png, src/app/apple-icon.png  : the TA monogram (Reduced logo).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const LOGOS = process.argv[2] ?? path.resolve("../../THE ALFIE UPDATED/LOGOS");
const SRC = {
  alsh: "LOGO/RGB/06 SVG/THE ALFIE/The ALFIE ALSH_Stacked Logo_Green on White.svg",
  partners: "LOGO/RGB/04 PNG/72DPI/THE ALFIE_SPONSORSHIP - NO BG/The ALFIE_SPONSORSHIP_Horizontal Logo_Green on White.png",
  monogram: "LOGO 4/RGB/04 PNG/72DPI/THE ALFIE - NO BG/The ALFIE_Reduced Logo_Green on White.png",
};

mkdirSync("public/brand", { recursive: true });

// 1. Header logo: drop the white background rect and crop the viewBox to the clear-space box.
let svg = readFileSync(path.join(LOGOS, SRC.alsh), "utf8");
svg = svg.replace(/<rect class="cls-5" x="0" width="[\d.]+" height="[\d.]+"\/>/, "");
const pad = 283.46;
const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
svg = svg.replace(/viewBox="[^"]+"/, `viewBox="${pad} ${pad} ${(w - pad * 2).toFixed(2)} ${(h - pad * 2).toFixed(2)}"`);
writeFileSync("public/brand/alfie-alsh-stacked-green.svg", svg);
console.log("alsh viewBox", (w - pad * 2).toFixed(2), (h - pad * 2).toFixed(2));

// 2. Founding-partner lock-up.
const partners = await sharp(path.join(LOGOS, SRC.partners)).trim().resize({ width: 1600 }).png().toBuffer({ resolveWithObject: true });
writeFileSync("public/brand/founding-partners-green.png", partners.data);
console.log("partners", partners.info.width, partners.info.height);

// 3. Favicon / home-screen icon: monogram on ivory with breathing room.
const mono = await sharp(path.join(LOGOS, SRC.monogram)).trim().toBuffer();
for (const [file, size] of [["src/app/icon.png", 512], ["src/app/apple-icon.png", 180]]) {
  const inner = Math.round(size * 0.72);
  const glyph = await sharp(mono).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#F6F4EE" } })
    .composite([{ input: glyph, gravity: "centre" }])
    .png()
    .toFile(file);
}
console.log("icons done");
