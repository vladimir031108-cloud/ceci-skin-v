// Prepara el banco fotográfico: toma las descargas de Pexels/Unsplash (fuentes/descargas/) y las
// fotos reales de la propietaria (originales/) y las deja en src/assets/images/<categoría>/,
// redimensionadas a un tamaño de trabajo. Astro genera después AVIF/WebP y srcset al compilar.
// Uso: npm run fotos
import sharp from "sharp";
import { mkdirSync, existsSync } from "node:fs";

const raiz = "src/assets/images";
const banco = {
  hero: ["hero-masaje-espalda"],
  massages: ["masaje-cuerpo-completo", "masaje-zona", "masaje-deportivo", "masaje-descontracturante", "masaje-velas"],
  facials: ["facial-nutritivo", "facial-personalizado", "piel-serum", "piel-madura", "contorno-ojos", "facial-manos", "facial-masaje"],
  "body-treatments": ["yesoterapia-vendas", "madero-zona", "madero-cuerpo", "madero-paquete", "madero-herramienta"],
  wellness: ["ambiente-velas", "ambiente-bandeja", "ambiente-frasco", "textura-gotero"],
};
for (const [cat, nombres] of Object.entries(banco)) {
  mkdirSync(`${raiz}/${cat}`, { recursive: true });
  for (const n of nombres) {
    const img = sharp(`fuentes/descargas/${n}.jpg`).rotate();
    const { width, height } = await img.metadata();
    const horizontal = width >= height;
    await img
      .resize(horizontal ? { width: 2200, withoutEnlargement: true } : { width: 1500, withoutEnlargement: true })
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(`${raiz}/${cat}/${n}.jpg`);
    console.log("✓", `${cat}/${n}.jpg`);
  }
}

// Material real de la propietaria (originales/): solo recortes, sin retoque.
const owner = `${raiz}/owner`;
mkdirSync(owner, { recursive: true });
const piezas = [
  ["facial-vapor.jpg", "1.jpg", { left: 0, top: 0, width: 893, height: 500 }],
  ["facial-mascarilla.jpg", "1.jpg", { left: 0, top: 532, width: 893, height: 500 }],
  ["facial-final.jpg", "1.jpg", { left: 0, top: 1062, width: 893, height: 538 }],
  // Solo la franja superior: debajo, el cartel original lleva texto promocional.
  ["yeso-cartel.jpg", "2.jpg", { left: 0, top: 0, width: 537, height: 212 }],
  ["yeso-frente.jpg", "2.jpg", { left: 275, top: 592, width: 262, height: 292 }],
  ["yeso-lateral.jpg", "2.jpg", { left: 0, top: 592, width: 262, height: 292 }],
  ["madero.jpg", "3.jpg", null],
  ["masaje-manos.jpg", "va-4.jpg", { left: 0, top: 40, width: 480, height: 584 }],
  ["masaje-reposo.jpg", "va-0.jpg", null],
  ["ventosas-video.jpg", "vb-11.jpg", null],
  ["ventosas-aplicacion.jpg", "vb-8.jpg", null],
  // Miniaturas de los videos en la galería (Astro las convierte a AVIF/WebP).
  ["poster-video-a.jpg", "va-2.jpg", null],
];
for (const [nombre, origen, recorte] of piezas) {
  if (!existsSync(`originales/${origen}`)) continue;
  let img = sharp(`originales/${origen}`).rotate();
  if (recorte) img = img.extract(recorte);
  await img.jpeg({ quality: 92, mozjpeg: true }).toFile(`${owner}/${nombre}`);
  console.log("✓", `owner/${nombre}`);
}
await sharp("originales/va-2.jpg").webp({ quality: 78 }).toFile("public/media/video-a.webp");
await sharp("originales/vb-8.jpg").webp({ quality: 78 }).toFile("public/media/video-b.webp");
console.log("✓ pósteres de video");
