// Genera favicon PNG, apple-touch-icon y la imagen para redes (og.jpg, 1200×630).
// Uso: node scripts/generar-iconos.mjs
import sharp from "sharp";
import { readFileSync } from "node:fs";

const svg = readFileSync("public/favicon.svg");
await sharp(svg, { density: 384 }).resize(32, 32).png().toFile("public/favicon-32.png");
await sharp(svg, { density: 384 }).resize(180, 180).flatten({ background: "#35261f" }).png().toFile("public/apple-touch-icon.png");

const W = 1200, H = 630;
const foto = await sharp("src/assets/images/hero/hero-masaje-espalda.jpg").resize(540, H, { fit: "cover", position: "centre" }).toBuffer();
const texto = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#f4eadc"/>
  <text x="70" y="120" font-family="Arial, sans-serif" font-size="18" letter-spacing="5" fill="#85663a">SPA A DOMICILIO · TEHUITZINGO, PUEBLA</text>
  <text x="66" y="270" font-family="Georgia, 'Times New Roman', serif" font-size="92" fill="#2f221c">ceci.skin.v</text>
  <text x="70" y="320" font-family="Arial, sans-serif" font-size="20" letter-spacing="7" fill="#75604f">SKIN &amp; WELLNESS STUDIO</text>
  <line x1="70" y1="375" x2="170" y2="375" stroke="#c4a06a" stroke-width="2"/>
  <text x="70" y="440" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="38" fill="#5b4134">Masajes, faciales y tratamientos</text>
  <text x="70" y="488" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="38" fill="#5b4134">corporales en tu casa.</text>
</svg>`);
await sharp(texto).composite([{ input: foto, left: W - 540, top: 0 }]).jpeg({ quality: 86, mozjpeg: true }).toFile("public/og.jpg");
console.log("✓ favicon-32.png, apple-touch-icon.png, og.jpg");
