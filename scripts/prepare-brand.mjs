// Builds the site's brand files from the confirmed logo pack (THE ALFIE UPDATED/LOGOS).
// Run from the repo root: node scripts/prepare-brand.mjs ["<path to LOGOS folder>"]
//
// The site runs on Alfie green with the all-white logo: without Heineken as a feature, the
// star is white, not red (brand guidance, 2026-12-08).
// - public/brand/alfie-alsh-stacked-white.svg : The ALFIE ALSH stacked, all white, background
//   and clear-space margin removed (spacing is handled in CSS instead).
// - public/brand/founding-partners-white.png  : the official founding-partner lock-up in white,
//   untouched apart from trimming and resizing. Never rebuild this from separate partner logos.
// - public/brand/alfie-social-icon.png        : round profile icon (white TA monogram on an
//   Alfie-green disc) for the Instagram "follow" card.
// - src/app/icon.png, src/app/apple-icon.png  : the white TA monogram on Alfie green.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const LOGOS = process.argv[2] ?? path.resolve("../../THE ALFIE UPDATED/LOGOS");
const SRC = {
  alsh: "LOGO 7/RGB/06 SVG/THE ALFIE/The ALFIE ALSH_Stacked Logo_White on Black.svg",
  partners: "LOGO 4/RGB/04 PNG/72DPI/THE ALFIE_SPONSORSHIP - NO BG/The ALFIE_SPONSORSHIP_Horizontal Logo_White on Green.png",
  monogram: "LOGO/RGB/06 SVG/THE ALFIE/The ALFIE_Reduced Logo_White on Black.svg",
};
const GREEN = "#003a2a"; // logo green

mkdirSync("public/brand", { recursive: true });

// Drops the artwork's background (the first, unstyled <rect>) and crops away the clear space.
function stripSvg(file, clear) {
  let svg = readFileSync(path.join(LOGOS, file), "utf8");
  svg = svg.replace(/<rect (?:x="0" )?width="[\d.]+" height="[\d.]+"\/>/, "");
  const [, , w, h] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  return svg.replace(/viewBox="[^"]+"/, `viewBox="${clear} ${clear} ${(w - clear * 2).toFixed(2)} ${(h - clear * 2).toFixed(2)}"`);
}

// 1. Header logo.
writeFileSync("public/brand/alfie-alsh-stacked-white.svg", stripSvg(SRC.alsh, 283.46));

// 2. Founding-partner lock-up.
const partners = await sharp(path.join(LOGOS, SRC.partners)).trim().resize({ width: 1600 }).png().toBuffer({ resolveWithObject: true });
writeFileSync("public/brand/founding-partners-white.png", partners.data);
console.log("partners", partners.info.width, partners.info.height);

// 3. Round social icon: the TA monogram on a green disc, like a profile picture.
const mono = Buffer.from(stripSvg(SRC.monogram, 141.73));
{
  const size = 240;
  const glyph = await sharp(mono, { density: 600 }).resize(Math.round(size * 0.56), Math.round(size * 0.56), { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const disc = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${GREEN}"/></svg>`);
  await sharp(disc).composite([{ input: glyph, gravity: "centre" }]).png().toFile("public/brand/alfie-social-icon.png");
}

// 4. Favicon / home-screen icon.
for (const [file, size] of [["src/app/icon.png", 512], ["src/app/apple-icon.png", 180]]) {
  const inner = Math.round(size * 0.7);
  const glyph = await sharp(mono, { density: 600 }).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: GREEN } })
    .composite([{ input: glyph, gravity: "centre" }])
    .png()
    .toFile(file);
}
console.log("icons done");
