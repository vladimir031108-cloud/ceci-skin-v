// Verifica el sitio compilado (dist/): anclas internas, recursos locales, enlaces de WhatsApp,
// precios del catálogo, textos alternativos y datos estructurados. Uso: npm run build && npm run verificar
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const html = readFileSync("dist/index.html", "utf8");
const errores = [];
const ok = (cond, msg) => { if (!cond) errores.push(msg); };

// 1. Anclas internas
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [, h] of html.matchAll(/href="#([^"]*)"/g)) ok(ids.has(h), `Ancla rota: #${h}`);

// 2. Recursos locales (src, href, srcset, poster, data-visor-*)
const locales = new Set();
for (const [, u] of html.matchAll(/(?:src|href|poster|data-visor-img|data-visor-video|data-visor-poster)="(\/[^"#]*)"/g)) locales.add(u);
for (const [, s] of html.matchAll(/srcset="([^"]+)"/g)) s.split(",").forEach((p) => locales.add(p.trim().split(" ")[0]));
for (const u of locales) {
  const ruta = decodeURIComponent(u.split("?")[0]);
  const archivo = ruta.endsWith("/") ? join("dist", ruta, "index.html") : join("dist", ruta);
  ok(existsSync(archivo), `Recurso inexistente: ${u}`);
}

// 3. WhatsApp e Instagram
const wa = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]*)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
ok(wa.length > 0, "No hay enlaces de WhatsApp");
for (const u of wa) {
  ok(u.startsWith("https://wa.me/522751064740"), `Número de WhatsApp incorrecto: ${u}`);
  const t = new URL(u).searchParams.get("text");
  if (t !== null) ok(t.length > 0, `Mensaje vacío: ${u}`);
}
ok(html.includes('data-numero="522751064740"'), "El formulario no tiene el número de WhatsApp");
ok(html.includes("https://www.instagram.com/ceci.skin.v/"), "Falta el enlace a Instagram");

// 4. Catálogo: 13 servicios con su precio confirmado
const precios = {
  "Masaje descontracturante con ventosas": 600, "Masaje relajante cuerpo completo": 500, "Masaje relajante 1 zona": 300,
  "Masaje deportivo": 300, "Maderoterapia por zona": 450, "Maderoterapia cuerpo completo": 650,
  "Paquete de 5 sesiones de maderoterapia por zona": 1250, "Facial nutritivo": 350, "Facial personalizado": 450,
  "Facial despigmentante": 600, "Facial para piel madura": 600, "Facial personalizado + contorno de ojos": 550, "Yesoterapia": 600,
};
const tarjetas = (html.match(/data-abrir-tratamiento=/g) || []).length;
ok(tarjetas === 13, `Se esperaban 13 tarjetas y hay ${tarjetas}`);
ok((html.match(/<dialog class="ficha"/g) || []).length === 13, "Faltan fichas de tratamiento");
for (const [n, p] of Object.entries(precios)) {
  const precio = `$${p.toLocaleString("es-MX")} MXN`;
  ok(html.includes(`data-nombre="${n.replace("&", "&amp;")}" data-precio="${precio}"`) || html.includes(`data-nombre="${n}" data-precio="${precio}"`), `Precio incorrecto o ausente en el formulario: ${n} → ${precio}`);
}

// 5. Accesibilidad básica
for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) ok(/\salt(="|[\s>])/.test(tag), `Imagen sin alt: ${tag.slice(0, 90)}`);
ok((html.match(/<h1[\s>]/g) || []).length === 1, "Debe haber exactamente un h1");
ok(/<html lang="es-MX"/.test(html), "Falta lang");

// 6. SEO
for (const meta of ['name="description"', 'property="og:image"', 'rel="canonical"', 'property="og:title"']) ok(html.includes(meta), `Falta ${meta}`);
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
ok(ld.some((d) => d["@type"] === "HealthAndBeautyBusiness"), "Falta el negocio en datos estructurados");
ok(ld.some((d) => d["@type"] === "FAQPage"), "Faltan las preguntas en datos estructurados");
ok(!/"streetAddress"|"aggregateRating"|"review"/.test(JSON.stringify(ld)), "Datos estructurados con dirección o reseñas inventadas");
for (const f of ["robots.txt", "sitemap.xml", "favicon.svg", "og.jpg", "404.html", "_headers", "creditos/index.html", "images/IMAGE-SOURCES.md"]) ok(existsSync(join("dist", f)), `Falta dist/${f}`);
ok(readFileSync("dist/sitemap.xml", "utf8").includes("/creditos/"), "El sitemap no incluye /creditos/");
ok(!readFileSync("dist/404.html", "utf8").includes('rel="canonical"'), "La 404 (noindex) no debe declarar canonical");

// 7. Sin imágenes remotas y fotos ilustrativas identificadas
ok(!/(src|srcset|poster)="https?:\/\//.test(html), "Hay imágenes o pósteres cargados desde otro dominio");
ok((html.match(/Imagen ilustrativa/g) || []).length >= 12, "Faltan etiquetas «Imagen ilustrativa» en las fichas");
ok(html.includes('href="/creditos/"'), "Falta el enlace a los créditos de imágenes");

if (errores.length) { console.error(`✗ ${errores.length} problema(s):\n- ${errores.join("\n- ")}`); process.exit(1); }
console.log(`✓ Verificación correcta: ${ids.size} ids, ${locales.size} recursos locales, ${wa.length} enlaces de WhatsApp, 13 tratamientos con precio.`);
