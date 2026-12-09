import { site } from "../config/site";

// Respuestas con información confirmada únicamente.
export const preguntas = [
  {
    p: "¿Los servicios son a domicilio?",
    r: "Sí. Todos los tratamientos se realizan exclusivamente a domicilio. ceci.skin.v no cuenta con un local abierto al público.",
  },
  {
    p: "¿En qué zonas ofrecen atención?",
    r: `En ${site.zona}. Al solicitar tu cita, comparte tu ubicación por WhatsApp para confirmar que tu domicilio está dentro de la zona de cobertura.`,
  },
  {
    p: "¿Cómo puedo reservar?",
    r: "Elige tu tratamiento en esta página y completa la solicitud: se prepara un mensaje de WhatsApp con el tratamiento, el precio, la fecha y el horario que prefieres. Puedes editarlo antes de enviarlo.",
  },
  {
    p: "¿Mi cita queda confirmada al enviar el mensaje?",
    r: "No. Tu mensaje es una solicitud. La cita queda confirmada únicamente cuando ceci.skin.v te responde por WhatsApp con la fecha y el horario disponibles.",
  },
  {
    p: "¿Cómo puedo consultar los tratamientos y precios?",
    r: "En la sección Tratamientos están los 13 servicios con su precio. Toca «Conocer tratamiento» para ver en qué consiste cada uno, para quién es adecuado y sus precauciones.",
  },
  {
    p: "¿Cómo puedo conocer la disponibilidad?",
    r: `Escribe por WhatsApp al ${site.whatsapp.visible} con la fecha y el horario que te interesan, y recibirás respuesta con la disponibilidad.`,
  },
];
