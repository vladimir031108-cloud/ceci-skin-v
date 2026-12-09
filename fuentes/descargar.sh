#!/usr/bin/env bash
# Descarga del banco fotográfico (Pexels y Unsplash, licencias de uso comercial gratuito).
# Registro completo en public/images/IMAGE-SOURCES.md. Uso: bash fuentes/descargar.sh
set -e
cd "$(dirname "$0")/descargas"
px() { curl -sS -L -o "$1.jpg" "https://images.pexels.com/photos/$2/pexels-photo-$2.jpeg?auto=compress&w=2600&q=88"; }
us() { curl -sS -L -o "$1.jpg" "https://images.unsplash.com/$2?w=2600&q=88&fm=jpg"; }
px hero-masaje-espalda 38407788
px masaje-cuerpo-completo 6629604
us masaje-descontracturante photo-1741522509438-a120c0bb5e88
us masaje-zona photo-1712638932314-e2b185ca0930
us masaje-deportivo photo-1757689314932-bec6e9c39e51
us masaje-velas photo-1598901986949-f593ff2a31a6
px madero-zona 6628691
px madero-cuerpo 9335985
px madero-paquete 6628699
px madero-herramienta 6187847
us facial-nutritivo photo-1761718209835-c8586b7dcac0
us facial-personalizado photo-1761718210089-ba3bb5ccb54f
us facial-espuma photo-1761718209708-9ab9ba1c7252
us facial-reposo photo-1683408640631-2c99fff964d7
us facial-masaje photo-1643684391140-c5056cfd3436
px facial-masaje-cabeza 6629556
px facial-manos 6628815
px piel-serum 8148742
px piel-madura 6724509
px contorno-ojos 5313762
px yesoterapia-vendas 18127464
px ambiente-velas 7795824
px ambiente-bandeja 7795393
px ambiente-frasco 7795756
px textura-gotero 6663598
