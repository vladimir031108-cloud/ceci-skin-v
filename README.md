# ceci.skin.v · sitio web

Sitio de una página para **ceci.skin.v · Skin & Wellness Studio**: masajes, faciales, maderoterapia y
yesoterapia **exclusivamente a domicilio** en Tehuitzingo, Puebla y alrededores.

Astro 7 estático + TypeScript, sin backend ni servicios de pago. Las citas se solicitan por WhatsApp.

## Comandos

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + compilación en dist/
npm run verificar  # revisa dist/: anclas, recursos, WhatsApp, 13 precios, alt, SEO
npm run fotos      # prepara el banco: fuentes/descargas/ y originales/ → src/assets/images/
node scripts/generar-iconos.mjs   # favicon PNG, apple-touch-icon y og.jpg
```

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| WhatsApp, Instagram, zona, título y descripción SEO | `src/config/site.ts` |
| Tratamientos: nombre, precio, foto, textos de la ficha y precauciones | `src/data/tratamientos.ts` |
| Paquetes y promociones (agregar, pausar con `activa: false`) | `src/data/promociones.ts` |
| Preguntas frecuentes | `src/data/preguntas.ts` |
| Fotos y videos de la galería (solo material real) | `src/components/Galeria.astro` (lista `piezas`) |
| Créditos y licencias de imágenes | `src/data/creditos.ts` → `node scripts/generar-creditos.mjs` |
| Colores y tipografía | `src/styles/global.css` (`:root`) |

## Reservas

Cada tratamiento abre una ficha con su información y el botón **Solicitar cita**, que preselecciona el
servicio en el formulario. El formulario arma un mensaje editable (tratamiento, precio, nombre, fecha,
horario, localidad y solicitud de disponibilidad) y abre `wa.me/522751064740` con el texto codificado.
Toda solicitud se presenta como **pendiente de confirmación**; el sitio no guarda datos.

Cada ficha tiene enlace directo: `/#facial-nutritivo`, `/#yesoterapia`, etc.

## Fotografías

`src/assets/images/` (Astro genera AVIF y WebP en varios tamaños al compilar):

- `owner/`: material real de ceci.skin.v, recortado de `originales/` (fotos y fotogramas de los videos de WhatsApp).
- `hero/`, `massages/`, `facials/`, `body-treatments/`, `wellness/`: fotos ilustrativas de Pexels y Unsplash
  (originales en `fuentes/descargas/`, script `fuentes/descargar.sh`).

Reglas: la galería y la sección Experiencia usan solo material real. Las fotos de banco se identifican como
«Imagen ilustrativa» y se acreditan en `/creditos/` y en `public/images/IMAGE-SOURCES.md`. Un tratamiento con
foto real lleva `fotoReal: true` en `src/data/tratamientos.ts` y muestra la etiqueta «Foto real».

Para sustituir una foto ilustrativa por una real: guárdala en `src/assets/images/owner/`, cambia el import en
`src/data/tratamientos.ts`, marca `fotoReal: true` y actualiza `src/data/creditos.ts`.

Los videos están en `public/media/` (MP4 y póster WebP).

## Netlify

`netlify.toml` compila con `npm run build` y publica `dist/`. `public/_headers` define encabezados de
seguridad y caché. Si hay dominio propio, define la variable `SITIO_URL` (p. ej. `https://ceciskinv.com`)
para canónicas, Open Graph y sitemap; sin ella se usa la URL que entrega Netlify.

## Publicación y actualizaciones

- Sitio: <https://ceci-skin-v.netlify.app> · Repositorio: <https://github.com/vladimir031108-cloud/ceci-skin-v>
- Netlify está enlazado a la rama `main`: **cada `git push` a `main` compila y publica solo** (Node 22,
  `npm run build`, carpeta `dist`). El avance se ve en *Deploys* del proyecto `ceci-skin-v` en Netlify.

Flujo para un cambio (precio, texto, foto):

1. Edita el archivo indicado en la tabla de arriba.
2. Comprueba en local: `npm run dev` para verlo; luego `npm run build` y `npm run verificar`.
3. `git add -A`, `git commit -m "Describe el cambio"` y `git push`.
4. En uno o dos minutos el cambio está en línea. Si la compilación falla, Netlify mantiene la versión anterior.

Para publicar sin GitHub (emergencia): `npm run build` y `npx netlify-cli deploy --prod --dir dist` con la
sesión de la CLI de Netlify. Añade `[skip netlify]` al mensaje de un commit para que no se publique.
