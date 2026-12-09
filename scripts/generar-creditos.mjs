// Escribe public/images/IMAGE-SOURCES.md a partir de src/data/creditos.ts (Node 23.6+ lee TypeScript).
// Uso: node scripts/generar-creditos.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { creditos, licencias } from "../src/data/creditos.ts";

const fila = (c) => `| \`${c.archivo}\` | ${c.fuente} | ${c.url ? `[enlace](${c.url})` : "—"} | ${c.autor ? (c.autorUrl ? `[${c.autor}](${c.autorUrl})` : c.autor) : "ceci.skin.v"} | ${licencias[c.licencia] ? `[${c.licencia}](${licencias[c.licencia]})` : c.licencia} | ${c.uso} |`;
const ilustrativas = creditos.filter((c) => c.fuente !== "ceci.skin.v");
const propias = creditos.filter((c) => c.fuente === "ceci.skin.v");
const md = `# Fuentes de las imágenes · ceci.skin.v

Registro de todas las fotografías y videos del sitio. Archivo generado desde \`src/data/creditos.ts\`
con \`node scripts/generar-creditos.mjs\`; edita ese archivo, no este.

- Las rutas de archivo son relativas a \`src/assets/images/\` (Astro las optimiza a AVIF/WebP al compilar);
  las que empiezan con \`/\` están en \`public/\`.
- Las fotografías de Pexels y Unsplash son **ilustrativas**: no muestran trabajos, clientes ni resultados de
  ceci.skin.v. El sitio las identifica como tales y nunca las presenta como material propio.
- Licencias consultadas el 9 de diciembre de 2026:
  - [Licencia Pexels](https://www.pexels.com/license/): uso gratuito, comercial incluido; sin atribución obligatoria.
    No se permite vender copias sin modificar, redistribuirlas en otras plataformas, usarlas como parte de una
    marca, mostrar a personas identificables de forma ofensiva ni dar a entender que respaldan el negocio.
  - [Licencia Unsplash](https://unsplash.com/license): uso gratuito, comercial incluido; sin atribución obligatoria.
    No se permite venderlas sin modificaciones significativas ni compilarlas para replicar un servicio similar. Solo se usaron
    fotos marcadas como «Foto gratuita» (ninguna de Unsplash+).
- Aun sin obligación, se da crédito a cada autor en la página \`/creditos/\` del sitio.
- Originales descargados: \`fuentes/descargas/\` (script \`fuentes/descargar.sh\`). Originales de la propietaria: \`originales/\`.

## Fotografías ilustrativas (${ilustrativas.length})

| Archivo | Fuente | URL | Autor | Licencia | Uso en el sitio |
|---|---|---|---|---|---|
${ilustrativas.map(fila).join("\n")}

## Material real de ceci.skin.v (${propias.length})

Fotografías y videos enviados por la propietaria por WhatsApp (originales en \`originales/\`).
Las fotos 4, 5, 6 y 7 que también se recibieron no se usan: su procedencia no está confirmada
(parecen imágenes de terceros o referencias).

| Archivo | Fuente | URL | Autor | Licencia | Uso en el sitio |
|---|---|---|---|---|---|
${propias.map(fila).join("\n")}
`;
mkdirSync("public/images", { recursive: true });
writeFileSync("public/images/IMAGE-SOURCES.md", md);
console.log(`✓ public/images/IMAGE-SOURCES.md (${creditos.length} registros)`);
