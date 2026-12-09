// Datos confirmados por la propietaria. No agregues aquí dirección física, certificaciones,
// años de experiencia ni reseñas: el negocio atiende solo a domicilio.
export const site = {
  nombre: "ceci.skin.v",
  descriptor: "Skin & Wellness Studio",
  zona: "Tehuitzingo, Puebla y alrededores",
  municipio: "Tehuitzingo",
  estado: "Puebla",
  whatsapp: {
    visible: "+52 275 106 4740",
    // Formato internacional sin signos para wa.me (52 = México).
    numero: "522751064740",
  },
  instagram: {
    usuario: "ceci.skin.v",
    url: "https://www.instagram.com/ceci.skin.v/",
  },
  titulo: "ceci.skin.v · Masajes, faciales y spa a domicilio en Tehuitzingo, Puebla",
  descripcion:
    "Masajes, faciales, maderoterapia y yesoterapia a domicilio en Tehuitzingo, Puebla y alrededores. Consulta precios y solicita tu cita por WhatsApp.",
} as const;

/** Enlace de WhatsApp con el mensaje codificado correctamente. */
export function enlaceWhatsApp(mensaje?: string): string {
  const base = `https://wa.me/${site.whatsapp.numero}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

export const formatoPrecio = (mxn: number) =>
  `$${mxn.toLocaleString("es-MX")} MXN`;
