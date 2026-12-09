import type { APIRoute } from "astro";

// Páginas indexables: la portada (todo el catálogo) y los créditos de imágenes.
const paginas = [
  { ruta: "/", prioridad: "1.0", frecuencia: "monthly" },
  { ruta: "/creditos/", prioridad: "0.2", frecuencia: "yearly" },
];

export const GET: APIRoute = ({ site }) => {
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = paginas
    .map((p) => `  <url><loc>${new URL(p.ruta, site).href}</loc><lastmod>${hoy}</lastmod><changefreq>${p.frecuencia}</changefreq><priority>${p.prioridad}</priority></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
