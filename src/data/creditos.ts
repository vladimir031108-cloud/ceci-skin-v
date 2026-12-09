// Registro de fotografías: fuente, autor, licencia y uso en el sitio.
// Genera public/images/IMAGE-SOURCES.md con: node scripts/generar-creditos.mjs
// y alimenta la página /creditos/.

export type Licencia = "Licencia Pexels" | "Licencia Unsplash" | "Material propio de ceci.skin.v";

export interface Credito {
  archivo: string; // ruta dentro de src/assets/images/ o public/
  fuente: "Pexels" | "Unsplash" | "ceci.skin.v";
  url?: string;
  autor?: string;
  autorUrl?: string;
  licencia: Licencia;
  uso: string;
}

export const licencias: Record<Licencia, string> = {
  "Licencia Pexels": "https://www.pexels.com/license/",
  "Licencia Unsplash": "https://unsplash.com/license",
  "Material propio de ceci.skin.v": "",
};

const px = (archivo: string, id: string, slug: string, autor: string, uso: string): Credito => ({
  archivo, fuente: "Pexels", url: `https://www.pexels.com/photo/${slug}-${id}/`, autor, licencia: "Licencia Pexels", uso,
});
const us = (archivo: string, id: string, autor: string, usuario: string, uso: string): Credito => ({
  archivo, fuente: "Unsplash", url: `https://unsplash.com/photos/${id}`, autor, autorUrl: `https://unsplash.com/@${usuario}`, licencia: "Licencia Unsplash", uso,
});
const own = (archivo: string, uso: string): Credito => ({ archivo, fuente: "ceci.skin.v", licencia: "Material propio de ceci.skin.v", uso });

export const creditos: Credito[] = [
  // Bancos de imágenes (ilustrativas)
  px("hero/hero-masaje-espalda.jpg", "38407788", "relaxing-back-massage-in-spa-setting", "tommy picone", "Portada"),
  px("massages/masaje-cuerpo-completo.jpg", "6629604", "a-masseuse-giving-a-back-massage", "Kaboompics", "Masaje relajante cuerpo completo"),
  us("massages/masaje-zona.jpg", "yBLLzNcA6GU", "Mat Kilkeary", "matkilkeary", "Masaje relajante 1 zona"),
  us("massages/masaje-deportivo.jpg", "YBfzGCJjLuI", "Stephen Olmo", "seaolivestudios", "Masaje deportivo"),
  us("massages/masaje-descontracturante.jpg", "nMVUTY8_gGw", "Massage a Domicile", "massage_a_domicile", "Banco de reserva (sin uso actual)"),
  us("massages/masaje-velas.jpg", "WAm_HaI4W2E", "Katherine Hanlon", "tinymountain", "Contacto (fondo)"),
  px("body-treatments/madero-zona.jpg", "6628691", "a-woman-having-a-massage", "KoolShooters", "Maderoterapia por zona"),
  px("body-treatments/madero-cuerpo.jpg", "9335985", "a-woman-having-a-body-massage", "olia danilevich", "Maderoterapia cuerpo completo"),
  px("body-treatments/madero-paquete.jpg", "6628699", "woman-having-a-body-massage", "KoolShooters", "Paquete de 5 sesiones de maderoterapia"),
  px("body-treatments/madero-herramienta.jpg", "6187847", "oily-hands-of-a-person-holding-brown-wooden-stick", "Tima Miroshnichenko", "Paquetes y promociones"),
  px("body-treatments/yesoterapia-vendas.jpg", "18127464", "hands-of-a-masseur-wrapping-a-leg", "Andrea Mosti", "Yesoterapia"),
  us("facials/facial-nutritivo.jpg", "Xxs9WvkUPLo", "kimia kazemi", "kimick", "Facial nutritivo"),
  us("facials/facial-personalizado.jpg", "RbIcMsh0NSk", "kimia kazemi", "kimick", "Facial personalizado"),
  px("facials/piel-serum.jpg", "8148742", "a-person-holding-a-glass-bottle-and-a-dropper", "Vie Studio", "Facial despigmentante"),
  px("facials/piel-madura.jpg", "6724509", "a-woman-touching-her-collar-bone", "RDNE Stock project", "Facial para piel madura"),
  px("facials/contorno-ojos.jpg", "5313762", "closed-eyes-woman-with-under-eye-masks-smiling", "Thirdman", "Facial personalizado + contorno de ojos"),
  px("facials/facial-manos.jpg", "6628815", "a-woman-having-a-face-massage", "KoolShooters", "Banco de reserva (sin uso actual)"),
  us("facials/facial-masaje.jpg", "rWwuf8yKw4Y", "Dominique Rivas", "dominiquerivu", "Banco de reserva (sin uso actual)"),
  px("wellness/ambiente-velas.jpg", "7795824", "glass-jar-on-brown-wooden-tray", "Alesia Kozik", "Sección A domicilio"),
  px("wellness/ambiente-bandeja.jpg", "7795393", "candles-in-glass-containers-on-a-wooden-tray", "Alesia Kozik", "Banco de reserva (sin uso actual)"),
  px("wellness/ambiente-frasco.jpg", "7795756", "brown-bottle-on-towels", "Alesia Kozik", "Banco de reserva (sin uso actual)"),
  px("wellness/textura-gotero.jpg", "6663598", "black-and-white-dropper-bottle-on-brown-textile", "Arina Krasnikova", "Banco de reserva (sin uso actual)"),

  // Material real de la propietaria
  own("owner/ventosas-video.jpg", "Tarjeta y ficha: masaje descontracturante con ventosas (fotograma de video propio)"),
  own("owner/ventosas-aplicacion.jpg", "Miniatura del video de ventosas (galería)"),
  own("owner/poster-video-a.jpg", "Miniatura del video de masaje de manos (galería)"),
  own("owner/masaje-manos.jpg", "Portada (recuadro «Sesión real»)"),
  own("owner/masaje-reposo.jpg", "Galería"),
  own("owner/facial-vapor.jpg", "Galería"),
  own("owner/facial-mascarilla.jpg", "Galería"),
  own("owner/facial-final.jpg", "Galería"),
  own("owner/yeso-cartel.jpg", "Galería"),
  own("owner/yeso-frente.jpg", "Galería"),
  own("owner/yeso-lateral.jpg", "Galería"),
  own("owner/madero.jpg", "Galería"),
  own("/media/video-a.mp4", "Experiencia ceci y galería (video propio)"),
  own("/media/video-b.mp4", "Experiencia ceci y galería (video propio)"),
];
