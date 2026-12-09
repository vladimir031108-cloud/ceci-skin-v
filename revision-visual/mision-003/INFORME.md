# ceci.skin.v · Misión 003: preparación para lanzamiento

Fecha: 9 de diciembre de 2026.

- No se publicó nada, no se creó ningún deploy y no se hizo merge.
- El trabajo queda en una rama local con un commit (ver sección 5).

## 1. Estado comercial

Se revisaron los 13 tratamientos contra el catálogo confirmado. Nombres, precios y categorías son coherentes en tarjetas, fichas, lista de precios, formulario, datos estructurados y paquete.

| Categoría | Tratamiento | Precio | Foto |
|---|---|---|---|
| Masajes | Descontracturante con ventosas | $600 | **Real** (video propio) |
| | Relajante cuerpo completo | $500 | Ilustrativa |
| | Relajante 1 zona | $300 | Ilustrativa |
| | Deportivo | $300 | Ilustrativa |
| Maderoterapia | Por zona | $450 | Ilustrativa |
| | Cuerpo completo | $650 | Ilustrativa |
| | Paquete 5 sesiones por zona | $1,250 ($250 por sesión) | Ilustrativa |
| Faciales | Nutritivo | $350 | Ilustrativa |
| | Personalizado | $450 | Ilustrativa |
| | Despigmentante | $600 | Ilustrativa |
| | Piel madura | $600 | Ilustrativa |
| | Personalizado + contorno de ojos | $550 | Ilustrativa |
| Corporales | Yesoterapia | $600 | Ilustrativa |

- Las 13 fotos son distintas entre sí y cada una corresponde al tratamiento.
- Beneficios: se comunican como «beneficios que se buscan» y en términos de sensación o aspecto («sensación de ligereza», «aspecto más luminoso»). No hay promesas de eliminar grasa, toxinas o manchas, ni resultados permanentes.
- Correcciones de esta misión:
  - **Despigmentante y Yesoterapia.** «Requiere valoración previa» afirmaba un proceso que la propietaria no ha confirmado. Ahora dice «Antes de agendar, cuéntanos por WhatsApp…». Se conservan las advertencias sobre resultados variables, no permanentes, protector solar, embarazo y circulación, y la recomendación de dermatólogo.
  - **Paquete.** «Una sesión individual por zona cuesta $450 MXN» aparecía en la lista de lo que incluye, y no es algo incluido. Se retiró: el ahorro ya se explica aparte (pagas $1,000 MXN menos).
  - **Código.** Los nombres de las variables de las fotos en `tratamientos.ts` correspondían a las fotos anteriores. Se renombraron para evitar errores al cambiar fotos.

## 2. Experiencia de conversión (recorrido en móvil, 375 px)

Recorrido completo probado en el navegador: descubrir un tratamiento, abrir su ficha, ver precio y detalles, solicitar la cita y abrir WhatsApp.

1. **Descubrir:** el filtro por categoría y las filas compactas muestran nombre, resumen y precio sin abrir nada.
2. **Entender:** la ficha ocupa toda la pantalla y se lee en este orden: qué es, para qué sirve, beneficios, para quién, por qué elegirlo y precauciones.
3. **Precio:** aparece en la tarjeta, en la ficha y en el botón fijo («Solicitar cita · $350 MXN»).
4. **Solicitar:**
   - El botón cierra la ficha, preselecciona el tratamiento y lleva el foco a la fecha.
   - Si faltan fecha, horario o localidad, aparece un aviso en cada campo.
   - El mensaje de WhatsApp lleva tratamiento, precio, fecha en formato largo, hora en 12 h, localidad y «Quedo pendiente de su confirmación».
5. **Confirmación:** el estado dice que la cita se confirma cuando llegue la respuesta. Nunca se muestra como confirmada.

Mejoras de esta misión, sin añadir elementos al diseño:

- **«¿Dudas? Pregunta por WhatsApp» en cada ficha.** Lleva el nombre y el precio del tratamiento ya escritos, para quien quiere preguntar antes de llenar la solicitud. El área táctil es de 44 px.
- **Barra fija de la ficha en móvil.** Ahora tiene fondo opaco (antes el texto de atrás se veía a través) y es más compacta.
- **Botón flotante de WhatsApp.** Se oculta mientras la solicitud o el contacto están a la vista, donde ya hay un botón de WhatsApp. Así ya no tapa el botón «Enviar solicitud» en móvil. Probado: visible en Tratamientos y Galería, oculto en Reserva y Contacto.

## 3. Estado SEO y presencia comercial

| Elemento | Estado |
|---|---|
| Título | «ceci.skin.v · Masajes, faciales y spa a domicilio en Tehuitzingo, Puebla» |
| Descripción | Menciona servicios, zona, precios y WhatsApp |
| Open Graph / Twitter | Título, descripción, imagen 1200×630 (`og.jpg` con la foto de portada), `es_MX` |
| Favicon | SVG, PNG 32 y apple-touch-icon |
| Sitemap | Portada y, desde esta misión, `/creditos/` |
| robots.txt | Permite todo y declara el sitemap |
| Datos estructurados | `HealthAndBeautyBusiness` (zona de servicio sin dirección, teléfono, Instagram en `sameAs`, catálogo con los 13 precios), `FAQPage` y `WebSite`. Sin dirección física, reseñas ni calificaciones (lo comprueba `npm run verificar`) |
| Créditos | `/creditos/`: 16 fotos ilustrativas con autor, fuente y licencia; enlazada desde el catálogo y el pie |
| Instagram | `https://www.instagram.com/ceci.skin.v/` en Galería, Contacto y datos estructurados |
| Cobertura | «Tehuitzingo, Puebla y alrededores», solo a domicilio, cobertura confirmada por WhatsApp (en portada, A domicilio, Preguntas, Contacto y datos estructurados) |

- Corrección: la página 404 (que no se indexa) declaraba un canonical `/404/`. Ya no lo declara.

## 4. Estado de Netlify

Configuración revisada y documentada en `netlify.toml`. No se creó ningún sitio ni deploy.

| Ajuste | Valor |
|---|---|
| Base directory | `clientes/ceci-skin-v` (el proyecto vive dentro del repositorio de KRYON) |
| Build command | `npm run build` (`astro check` + `astro build`) |
| Publish directory | `dist` |
| Node | `NODE_VERSION = "22"` (Astro 7 exige 22.12 o superior; `engines` lo declara) |
| Variables | Opcional `SITIO_URL` con el dominio definitivo; sin ella se usa `URL` de Netlify |
| Redirects | No hacen falta: sitio de una página y Netlify sirve `404.html` automáticamente |
| Headers | `public/_headers`: CSP, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, HSTS y caché inmutable para `/_astro/*` |
| Compatibilidad | Astro estático, sin adaptador ni funciones |
| Compilación selectiva | Nuevo `ignore`: solo compila si cambió algo en `clientes/ceci-skin-v` |

- Se simuló una compilación limpia como la de Netlify: copia del proyecto sin `node_modules`, `dist` ni las descargas, más `npm ci` y `npm run build`. Resultado: 0 errores y 3 páginas.
- Se probó con Node 26 local, no con Node 22.

## 5. Estado de GitHub

- **El repositorio de KRYON no tiene remoto configurado** (`git remote -v` vacío) y `gh` no está instalado. Por eso **no se pudo abrir el PR** ni aplicar la etiqueta `[skip netlify]`.
- Se preparó en local:
  - rama `clientes/ceci-skin-v-lanzamiento`, creada desde `main`;
  - un commit con **solo** `clientes/ceci-skin-v/`, cuyo mensaje empieza con `[skip netlify]` (Netlify omite los deploys de commits con esa marca).
- Los cambios pendientes de otros proyectos (sitio, PRODUCT.md y demás) no se tocaron y siguen sin commit en `main`.
- La rama se creó en un worktree aparte, así que tu copia de trabajo en `main` quedó igual.
- Quedan fuera del commit, por `.gitignore`:
  - `node_modules`, `dist`, `.astro`, `.taste-skill`;
  - `fuentes/descargas/` (18 MB, se recupera con `bash fuentes/descargar.sh`);
  - los mosaicos de capturas por sección.
- Para abrir el PR: configura el remoto de GitHub, sube la rama y crea el PR con el título `[skip netlify] ceci.skin.v: sitio listo para lanzamiento`.

## 6. Pruebas finales (resultados reales)

- `npx astro check`: 0 errores, 0 avisos y 0 sugerencias.
- `npm run build`: correcto, 3 páginas.
- `npm run verificar`: «✓ Verificación correcta: 62 ids, 419 recursos locales, 19 enlaces de WhatsApp, 13 tratamientos con precio». El verificador ahora también comprueba:
  - que el sitemap incluya `/creditos/`;
  - que la 404 no tenga canonical;
  - que no haya imágenes remotas;
  - que estén las etiquetas «Imagen ilustrativa» y el enlace a créditos.
- Lighthouse 12.8.2: build de producción en `astro preview` (localhost), Chrome headless, 9 de diciembre de 2026 a las 21:56 UTC. Informes en `lighthouse/`.

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | FCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Móvil | 98 | 100 | 100 | 100 | 2.1 s | 1.7 s | 0.005 | 0 ms |
| Escritorio | 100 | 100 | 100 | 100 | 0.5 s | 0.4 s | 0 | 0 ms |

- Avisos informativos: tamaño del DOM (1,319 elementos, por las 13 fichas dentro de la página) y entrega de imágenes.
- En producción los valores dependerán de la red y del CDN de Netlify.

## 7. Capturas actualizadas

En esta carpeta:

- página completa: `pagina-1440.jpg`, `pagina-768.jpg`, `pagina-390.jpg`, `pagina-320.jpg`;
- página de créditos: `creditos-390.jpg`;
- mosaicos por sección: en `secciones-*/`, solo en local.

## 8. Pendientes para lanzamiento

**Requieren tu aprobación o acción (producción, cuentas o costos):**

1. Configurar el remoto de GitHub, subir la rama y abrir el PR (no se hace merge sin revisión).
2. Crear el sitio en Netlify con Base directory `clientes/ceci-skin-v`.
3. Dominio: decidir si se usa `*.netlify.app` o uno propio. Con dominio propio, definir `SITIO_URL`.
4. El nombre `ceci-skin-v.netlify.app` es provisional: si Netlify asigna otro, se usará la variable `URL` automáticamente.

**Requieren a la propietaria:**

1. Fotos reales de los tratamientos: hoy 12 de 13 son ilustrativas.
2. Originales sin compresión de WhatsApp de las fotos y videos actuales.
3. Confirmar si hay valoración previa en despigmentante y yesoterapia. Si la hay, se puede volver a mencionar.
4. Confirmar cómo se agendan las 5 sesiones del paquete (la ficha ya invita a preguntarlo).
5. Procedencia de las fotos 4 a 7 enviadas en la Misión 001.

**Recomendado después del lanzamiento:**

- Alta en Google Business Profile como negocio con zona de servicio, sin dirección pública.
- Medición con Netlify Analytics o similar. No se añadió ninguna analítica para no introducir cookies ni costos sin tu decisión.
