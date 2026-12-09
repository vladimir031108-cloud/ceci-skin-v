# ceci.skin.v · Misión 004: lanzamiento oficial

Fecha: 9 de diciembre de 2026. Lanzamiento autorizado por el propietario.

## 1. Resultado

| | |
|---|---|
| URL pública | <https://ceci-skin-v.netlify.app> |
| Repositorio | <https://github.com/vladimir031108-cloud/ceci-skin-v> (público, rama `main`) |
| Proyecto en Netlify | `ceci-skin-v`; el nombre estaba libre, así que no hizo falta `ceci-skin-v-spa` |
| Deploy | Publicado y en línea (HTTP 200) |
| Publicación continua | Enlazada a `main` en GitHub: cada push compila y publica (ver sección 4) |

## 2. Repositorio independiente

- Se creó con historial nuevo a partir de `clientes/ceci-skin-v`, con el sitio en la raíz. No incluye otros proyectos de KRYON.
- 114 archivos. Incluye:
  - código fuente y configuración de Astro y Netlify;
  - fotografías optimizadas y videos;
  - documentación y créditos fotográficos (`public/images/IMAGE-SOURCES.md`);
  - informes de las misiones.
- Excluidos por `.gitignore`:
  - `node_modules`, `dist`, `.astro`, `.netlify` y `.taste-skill`;
  - `.env` y ajustes locales;
  - `fuentes/descargas/` (18 MB de originales de Pexels y Unsplash, recuperables con `fuentes/descargar.sh`);
  - mosaicos de capturas;
  - **las fotos 4 a 7 recibidas**, cuya procedencia no está confirmada, para no publicarlas en un repositorio público.
- Sin secretos: se revisó la lista de archivos antes del primer commit.
- `.gitattributes` fija los finales de línea en LF.
- El commit local `02e8f3d` es idéntico a `origin/main`.
- El espacio de trabajo de KRYON no se modificó. La carpeta tiene ahora su propio `.git`, y la rama local `clientes/ceci-skin-v-lanzamiento` de la Misión 003 sigue en el repositorio de KRYON.

## 3. Netlify

- Proyecto creado con la sesión existente de Netlify CLI.
- Configuración:
  - base: raíz del repositorio;
  - build: `npm run build`;
  - publicación: `dist`;
  - Node: 22 (`netlify.toml`);
  - framework: Astro estático, sin funciones.
- Primer deploy hecho con la CLI. Luego se enlazó el repositorio de GitHub mediante la app de Netlify ya instalada en la cuenta de GitHub.
- No se compró, contrató ni cambió ningún plan.

**Problemas encontrados y corregidos:**

1. **401 en la URL pública.** El equipo de Netlify protege por defecto los sitios nuevos con inicio de sesión de Netlify. Se desactivó la protección **solo en `ceci-skin-v`**. Los otros sitios del equipo (kryon-citas, kryon-pedidos-demo, kryon-citas-demo y kryon-apps-gym) conservan la suya; se comprobó después del cambio.
2. **Insignia «Powered by Netlify».** Netlify la inserta abajo a la derecha y tapaba el botón flotante de WhatsApp. La API no permite quitarla en este plan. El botón ahora se coloca encima de la insignia cuando está presente.
3. **Dos fotos reales de yesoterapia en JPG.** Miden 262 px, menos que cualquier tamaño de la lista, y se servían sin optimizar. Ahora salen en AVIF/WebP.

**Aviso:**

- La sesión de Netlify abierta en el navegador corresponde a **otra cuenta** (la de los proyectos sonria, ceci-premium y otros), distinta de la cuenta de la CLI, donde está `ceci-skin-v`. Para ver este proyecto en el panel web hay que entrar con la cuenta de la CLI.
- La cuenta del navegador muestra el aviso «más del 75 % de créditos usados este mes». No afecta a `ceci-skin-v`, que está en la otra cuenta.

## 4. Verificación en producción

Todo se probó sobre <https://ceci-skin-v.netlify.app>.

- **Recursos:** 412 recursos locales enlazados desde la página (imágenes, srcset, pósteres, videos, CSS y JS) responden 200.
  - `/robots.txt`, `/sitemap.xml` (portada y créditos), `/creditos/`, `/og.jpg`, el favicon y los 2 videos también responden 200.
  - Una ruta inexistente devuelve la página 404 propia.
- **Cabeceras:** CSP, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy y Permissions-Policy activas.
- **Escritorio (1440):**
  - Las 13 fichas abren, cada una con su precio correcto ($600, $500, $300, $300, $450, $650, $1,250, $350, $450, $600, $600, $550 y $600) y la etiqueta correcta: «Foto real» en ventosas e «Imagen ilustrativa» en el resto.
  - La navegación lleva a las 6 secciones.
  - 41 imágenes sin errores, en AVIF.
  - Los 2 videos se reproducen (readyState 4) y el visor de la galería abre videos y fotos.
  - Consola sin errores.
- **Enlaces:** los 18 enlaces de WhatsApp apuntan al mismo número, `wa.me/522751064740`. Instagram apunta a `https://www.instagram.com/ceci.skin.v/`.
- **Móvil (375):**
  - Sin desbordamiento horizontal.
  - El menú abre, navega y se cierra.
  - El botón de WhatsApp ya no queda bajo la insignia de Netlify.
- **Reserva de prueba (móvil):**
  - Se abrió la ficha de Yesoterapia; «Solicitar cita» preseleccionó el tratamiento.
  - Con fecha, horario y localidad, el envío generó un enlace a `wa.me/522751064740` con el mensaje completo y el aviso «Quedo pendiente de su confirmación».
  - `window.open` estaba interceptado, así que **no se envió ningún mensaje real a la propietaria**.
- **Lighthouse 12.8.2 sobre la URL pública** (9 de diciembre de 2026, 22:13 UTC; informes en `lighthouse/`):

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | FCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Móvil | 99 | 100 | 100 | 100 | 1.9 s | 1.4 s | 0 | 0 ms |
| Escritorio | 100 | 100 | 100 | 100 | 0.4 s | 0.4 s | 0 | 0 ms |

- Capturas de producción: `produccion-1440.jpg` y `produccion-390.jpg`.

## 5. Futuras actualizaciones

Ver la sección «Publicación y actualizaciones» del README:

1. Editar.
2. `npm run build` y `npm run verificar`.
3. `git push`.
4. Netlify publica solo.

## 6. Pendientes

- **Propietaria:**
  - fotos reales de los 12 tratamientos que hoy usan imagen ilustrativa;
  - originales sin compresión;
  - confirmar la valoración previa (despigmentante y yesoterapia) y cómo se agendan las sesiones del paquete.
- **Dominio propio (opcional, con costo):** si se contrata, se agrega en Netlify y se define `SITIO_URL`.
- **Google Business Profile** como negocio con zona de servicio, sin dirección pública.
