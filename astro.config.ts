import { defineConfig } from "astro/config";

// Dominio definitivo: cámbialo aquí cuando esté contratado. En Netlify, si no se define,
// se usa la URL principal del sitio (variable URL que Netlify entrega al compilar).
const dominio = process.env.SITIO_URL || process.env.URL || "https://ceci-skin-v.netlify.app";

export default defineConfig({
  site: dominio,
  trailingSlash: "always",
  // Sitio de una sola página: el CSS va en línea para no bloquear el primer pintado.
  build: { format: "directory", inlineStylesheets: "always" },
  image: { layout: "constrained" },
});
