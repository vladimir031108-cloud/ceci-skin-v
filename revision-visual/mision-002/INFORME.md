# ceci.skin.v · Misión 002: informe

Fecha: 9 de diciembre de 2026. No se hizo commit, merge ni deploy, y no se tocó producción.

## 1. Material original conservado

- `originales/` sigue intacto: las 7 fotos y los 2 videos de WhatsApp, más los fotogramas extraídos.
- Material real usado en el sitio (`src/assets/images/owner/`, solo recortes, sin retoque):
  - 3 fotos de facial: vapor, mascarilla y final.
  - Maderoterapia.
  - 3 vistas de yesoterapia. Al cartel se le recortó la franja con el texto «Reducción flacidez», que era una promesa de resultado.
  - 4 fotogramas de los videos: manos, reposo, ventosas y miniatura.
- Los 2 videos (`public/media/*.mp4`) se usan en Experiencia y en la Galería. Sus pósteres ahora son WebP.
- Las fotos 4, 5, 6 y 7 que se recibieron ya no se usan, porque su procedencia no está confirmada (parecen imágenes de terceros o referencias). La 5 mostraba pigmentación de otra persona.
- Galería y Experiencia contienen solo material real. Ninguna foto de banco se presenta como trabajo de Ceci.

## 2. Fotografías nuevas, fuentes y licencias

- Se descargaron 22 fotos: 12 de Pexels y 10 de Unsplash, de 2600 px de ancho, sin marcas de agua y gratuitas.
  - Están en `fuentes/descargas/`; el script que las descarga es `fuentes/descargar.sh`.
  - Se optimizaron hacia `src/assets/images/{hero,massages,facials,body-treatments,wellness}/`.
- Hoy se usan 16 de las 22. Las otras 6 quedan como banco de reserva y están marcadas así en el registro.
- Registro completo (archivo, fuente, URL, autor, licencia y uso):
  - `public/images/IMAGE-SOURCES.md`, generado desde `src/data/creditos.ts`;
  - la página pública `/creditos/`.
- Revisé hoy ambas licencias en sus páginas oficiales:
  - **Licencia Pexels:** permite uso comercial y no exige atribución. Prohíbe vender copias sin modificar, redistribuirlas en otras plataformas, usarlas como marca o dar a entender que las personas retratadas respaldan el negocio.
  - **Licencia Unsplash:** permite uso comercial y no exige atribución. Prohíbe venderlas sin modificación significativa y compilarlas para replicar un servicio similar. Solo se usaron fotos gratuitas, ninguna de Unsplash+.
- Se dio crédito aunque no es obligatorio.
- Cómo se identifican en el sitio:
  - en las fichas: «Imagen ilustrativa» o «Foto real de ceci.skin.v»;
  - en las tarjetas: «Foto real»;
  - una nota bajo el catálogo y una línea en el pie con enlace a créditos.
- **Desviación de estructura:** las imágenes están en `src/assets/images/`, no en `public/images/`. Astro solo optimiza (AVIF/WebP y srcset) lo que está en `src/assets`; en `public/` se servirían sin optimizar. La documentación sí está en `public/images/IMAGE-SOURCES.md`.

## 3. Mejoras visuales

- **Portada:**
  - Foto de masaje cálida a sangre (54 % del ancho) con un fundido hacia el marfil.
  - Recuadro «Sesión real» con un fotograma del video propio.
  - Datos calculados desde el catálogo: 13 tratamientos, desde $300 MXN, a domicilio.
  - En móvil, la foto va debajo del texto.
- **Experiencia:**
  - Los dos videos reales en composición superpuesta, horizontal y vertical, con la leyenda «Videos reales de sesiones».
  - Se reproducen sin sonido solo cuando están a la vista.
  - Un botón pausa ambos. Con movimiento reducido no arrancan solos.
- **Tratamientos:**
  - Las 13 tarjetas tienen la misma composición (foto vertical 4:5, nombre, resumen, precio y acción) y cada una lleva su propia foto, sin repeticiones.
  - En escritorio, cada categoría llena su fila (4, 3, 5 y 1 + tarjeta de ayuda), sin huecos.
  - En tableta, una tarjeta impar final pasa a horizontal. En móvil, filas compactas.
  - Se añadió la tarjeta «¿No sabes qué tratamiento elegir?», que lleva a WhatsApp.
  - El botón de la ficha muestra el precio («Solicitar cita · $600 MXN»).
- **Galería:**
  - Mosaico editorial de 11 piezas reales (2 videos y 9 fotos) más la pieza de Instagram.
  - En escritorio, la composición es fija y se alternan tamaños grande, ancho, alto y cuadrado.
  - En móvil, la rejilla es densa y no deja huecos.
  - Tiene un visor con flechas y teclado.
- **Paquete de maderoterapia:**
  - Bloque mocha con marco dorado, precio grande y $250 MXN por sesión.
  - Ahorro real calculado: «Pagas $1,000 MXN menos que reservando 5 sesiones por separado» (5 × $450 = $2,250 frente a $1,250). No es un descuento inventado.
- **A domicilio y contacto:** fotos de ambiente cálido. En el cierre, la acción principal es «Escribir por WhatsApp».
- **WhatsApp:** el botón flotante sigue discreto; aparece al pasar el 60 % de la primera pantalla.
- **Imagen para redes:** `og.jpg` se regeneró con la foto de portada.

## 4. Optimizaciones técnicas

- Todas las fotos pasan por `<Picture>` con AVIF y WebP de respaldo, srcset/sizes y dimensiones explícitas.
  - Debajo del primer pliegue se cargan con lazy loading.
  - La foto de portada lleva `fetchpriority="high"` y carga sin lazy loading.
- Los pósteres de video son WebP y los videos usan `preload="none"`.
- El CSS va en línea (`inlineStylesheets: "always"`), así que ya no bloquea el primer pintado.
- Contraste:
  - `--dorado-texto` pasó de #85663a a #735630;
  - `--suave` pasó de #75604f a #6a5546;
  - ambos cumplen AA sobre champagne y nude.
- El enlace de la marca ya no tiene un `aria-label` distinto al texto visible.
- El sitio no depende de ninguna imagen remota (verificado: 0 referencias externas en src, srcset y poster).

## 5. Lighthouse (resultados reales)

- Lighthouse 12.8.2 con Chrome headless, sobre el build de producción servido con `astro preview` en `localhost:4322`.
- Ejecución del 9 de diciembre de 2026, 21:00 UTC.
- Los informes completos están en `lighthouse/movil.report.html` y `lighthouse/escritorio.report.html` (junto con su JSON).

| | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | FCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Móvil | 98 | 100 | 100 | 100 | 2.1 s | 1.7 s | 0.006 | 0 ms |
| Escritorio | 100 | 100 | 100 | 100 | 0.5 s | 0.4 s | 0 | 0 ms |

- En la primera medición, antes de los arreglos, Accesibilidad dio 97 por contraste y por el nombre de la marca, y Rendimiento en móvil dio 97.
- Avisos que quedan:
  - El DOM tiene 1,319 elementos, por las 13 fichas completas dentro de la página.
  - Un diagnóstico informativo de reflujo forzado.
- Son mediciones locales: en Netlify los valores cambiarán según la red y el CDN.

## 6. Pruebas

- `npx astro check`: 0 errores, 0 avisos y 0 sugerencias.
- `npm run build`: correcto, 3 páginas (inicio, 404 y créditos).
- `npm run verificar`: «Verificación correcta: 62 ids, 419 recursos locales, 6 enlaces de WhatsApp, 13 tratamientos con precio».
- Navegador:
  - La ficha abre y cierra y actualiza el hash (`#facial-despigmentante`). Muestra la etiqueta «Imagen ilustrativa».
  - Los videos se reproducen al entrar en vista y el botón los pausa y reanuda.
  - El visor de la galería funciona.
  - «Solicitar paquete» preselecciona el paquete y compone el mensaje.
  - No hay desbordamiento horizontal ni imágenes rotas, y la consola no muestra errores.
- Capturas en esta carpeta:
  - página completa a 1440, 768, 390 y 320 (`pagina-*.jpg`);
  - mosaicos por sección a 1440, 390 y 320 (`secciones-*/`).
  - Problemas encontrados en las capturas y corregidos:
    - huecos en las rejillas de Maderoterapia y Faciales;
    - texto del cartel visible en la galería;
    - huecos en el mosaico de escritorio y en el de móvil;
    - la leyenda de los videos se encimaba en móvil;
    - los datos de la portada se partían a 320 px.

## 7. Pendientes de la propietaria

1. **Fotos reales a resolución completa.** 12 de los 13 tratamientos usan hoy una imagen ilustrativa; solo «Descontracturante con ventosas» usa foto real. Con fotos propias de cada servicio se sustituyen siguiendo el README.
2. **Originales sin compresión de WhatsApp** de las fotos y los videos actuales. Las piezas reales son pequeñas (de 262 a 1024 px).
3. **Procedencia de las fotos 4 a 7.** Si son suyas, pueden volver al sitio.
4. **Videos.** No hay ffmpeg en este equipo, así que los MP4 se sirven tal cual (1.0 MB y 1.9 MB, solo se cargan al verse). Conviene recomprimirlos o enviar versiones más ligeras.
5. **Publicación.** El dominio definitivo y el deploy en Netlify esperan su aprobación.
