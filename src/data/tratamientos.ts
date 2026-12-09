import type { ImageMetadata } from "astro";

import fotoVentosas from "../assets/images/owner/ventosas-video.jpg";
import fotoRelajanteCompleto from "../assets/images/massages/masaje-cuerpo-completo.jpg";
import fotoRelajanteZona from "../assets/images/massages/masaje-zona.jpg";
import fotoDeportivo from "../assets/images/massages/masaje-deportivo.jpg";
import fotoMaderoZona from "../assets/images/body-treatments/madero-zona.jpg";
import fotoMaderoCuerpo from "../assets/images/body-treatments/madero-cuerpo.jpg";
import fotoMaderoPaquete from "../assets/images/body-treatments/madero-paquete.jpg";
import fotoFacialNutritivo from "../assets/images/facials/facial-nutritivo.jpg";
import fotoFacialPersonalizado from "../assets/images/facials/facial-personalizado.jpg";
import fotoDespigmentante from "../assets/images/facials/piel-serum.jpg";
import fotoPielMadura from "../assets/images/facials/piel-madura.jpg";
import fotoContornoOjos from "../assets/images/facials/contorno-ojos.jpg";
import fotoYesoterapia from "../assets/images/body-treatments/yesoterapia-vendas.jpg";

/*
 * Catálogo de ceci.skin.v. Nombres y precios confirmados por la propietaria.
 * Redacción responsable: sin duraciones, ingredientes, técnicas no confirmadas
 * ni resultados garantizados. Los beneficios se presentan como objetivos que se buscan.
 */

export type CategoriaId = "masajes" | "maderoterapia" | "faciales" | "corporales";

export interface Categoria {
  id: CategoriaId;
  numero: string;
  nombre: string;
  intro: string;
}

export interface Tratamiento {
  id: string;
  categoria: CategoriaId;
  nombre: string;
  precio: number;
  /** Nota corta junto al precio (por ejemplo, el precio por sesión de un paquete). */
  notaPrecio?: string;
  foto: ImageMetadata;
  /** true si la fotografía es material real de ceci.skin.v; si no, es ilustrativa (banco de imágenes). */
  fotoReal?: boolean;
  alt: string;
  resumen: string;
  queEs: string;
  paraQueSirve: string;
  beneficios: string[];
  paraQuien: string;
  porQue: string;
  /** Precauciones o valoración previa, cuando aplica. */
  precauciones?: string;
}

export const categorias: Categoria[] = [
  {
    id: "masajes",
    numero: "01",
    nombre: "Masajes",
    intro: "Para soltar la tensión del día, descansar de verdad o recuperar el cuerpo después de entrenar.",
  },
  {
    id: "maderoterapia",
    numero: "02",
    nombre: "Maderoterapia",
    intro: "Masaje con instrumentos de madera para trabajar por zonas o el cuerpo completo.",
  },
  {
    id: "faciales",
    numero: "03",
    nombre: "Tratamientos faciales",
    intro: "Cuidado de la piel del rostro según lo que tu piel necesita hoy.",
  },
  {
    id: "corporales",
    numero: "04",
    nombre: "Tratamientos corporales",
    intro: "Tratamientos enfocados en el cuidado estético del cuerpo.",
  },
];

const precaucionMasaje =
  "Si estás embarazada, tienes alguna lesión reciente, una condición de salud o tomas medicamentos, coméntalo al solicitar tu cita para valorar si el tratamiento es adecuado para ti.";

export const tratamientos: Tratamiento[] = [
  // ——— MASAJES ———
  {
    id: "masaje-descontracturante-ventosas",
    categoria: "masajes",
    nombre: "Masaje descontracturante con ventosas",
    precio: 600,
    foto: fotoVentosas,
    alt: "Aplicación de ventosas en la espalda durante una sesión de ceci.skin.v",
    fotoReal: true,
    resumen: "Masaje enfocado en zonas con tensión acumulada, complementado con ventosas.",
    queEs:
      "Es un masaje que se concentra en las zonas donde el cuerpo acumula tensión, como espalda, cuello y hombros. Se complementa con ventosas: copas que se colocan sobre la piel y crean una ligera succión.",
    paraQueSirve:
      "Para aliviar la sensación de rigidez y carga muscular que dejan el estrés, las malas posturas o las jornadas largas.",
    beneficios: [
      "Sensación de alivio en zonas tensas",
      "Mayor relajación muscular",
      "Un momento de pausa y descanso",
    ],
    paraQuien:
      "Para quien siente contracturas, pesadez en la espalda o tensión constante en cuello y hombros, y busca un masaje más enfocado que uno de relajación.",
    porQue:
      "Combina el trabajo del masaje con el de las ventosas en una misma sesión, sin que tengas que salir de casa.",
    precauciones:
      "Las ventosas pueden dejar marcas circulares temporales en la piel. " + precaucionMasaje,
  },
  {
    id: "masaje-relajante-cuerpo-completo",
    categoria: "masajes",
    nombre: "Masaje relajante cuerpo completo",
    precio: 500,
    foto: fotoRelajanteCompleto,
    alt: "Manos de terapeuta masajeando la espalda en un ambiente cálido",
    resumen: "Un masaje de cuerpo completo pensado para desconectarte y descansar.",
    queEs:
      "Es un masaje de presión suave a moderada que recorre todo el cuerpo con movimientos lentos y envolventes.",
    paraQueSirve:
      "Para bajar el ritmo, liberar el cansancio acumulado y regalarte un espacio de calma total.",
    beneficios: [
      "Relajación general del cuerpo",
      "Sensación de descanso y bienestar",
      "Un momento para desconectarte del estrés",
    ],
    paraQuien:
      "Para quien quiere consentirse, descansar mejor o vivir su primera experiencia de masaje.",
    porQue:
      "Es la experiencia más completa de relajación y la recibes en la comodidad de tu casa, sin traslados de regreso.",
    precauciones: precaucionMasaje,
  },
  {
    id: "masaje-relajante-1-zona",
    categoria: "masajes",
    nombre: "Masaje relajante 1 zona",
    precio: 300,
    foto: fotoRelajanteZona,
    alt: "Masaje relajante en la pierna sobre una toalla blanca",
    resumen: "Relajación concentrada en la zona que tú elijas.",
    queEs:
      "Es un masaje relajante enfocado en una sola zona del cuerpo, por ejemplo espalda, piernas, pies o manos.",
    paraQueSirve:
      "Para atender una zona específica que sientes cansada o tensa cuando no necesitas un masaje completo.",
    beneficios: [
      "Alivio de la sensación de cansancio en la zona elegida",
      "Relajación en menos tiempo",
      "Una opción accesible para consentirte",
    ],
    paraQuien:
      "Para quien tiene una molestia o cansancio localizado, o quiere conocer el servicio antes de reservar un masaje completo.",
    porQue: "Es la forma más sencilla y accesible de empezar a cuidarte con masaje.",
    precauciones: precaucionMasaje,
  },
  {
    id: "masaje-deportivo",
    categoria: "masajes",
    nombre: "Masaje deportivo",
    precio: 300,
    foto: fotoDeportivo,
    alt: "Masaje con presión firme en el antebrazo",
    resumen: "Para personas activas que quieren cuidar su cuerpo antes o después de entrenar.",
    queEs:
      "Es un masaje con presión más firme, orientado a los músculos que más trabajan durante la actividad física.",
    paraQueSirve:
      "Para acompañar tu rutina de ejercicio y ayudarte a sentir el cuerpo menos cargado después del esfuerzo.",
    beneficios: [
      "Sensación de alivio muscular después de entrenar",
      "Mayor sensación de movilidad y ligereza",
      "Un apoyo para tu rutina de recuperación",
    ],
    paraQuien:
      "Para quien entrena, corre, juega algún deporte o tiene un trabajo físico y siente los músculos cargados.",
    porQue:
      "Te ayuda a cuidar tu cuerpo para seguir activo, sin tener que trasladarte después de entrenar.",
    precauciones:
      "No sustituye la atención de un profesional de la salud ante lesiones o dolor intenso. " + precaucionMasaje,
  },

  // ——— MADEROTERAPIA ———
  {
    id: "maderoterapia-por-zona",
    categoria: "maderoterapia",
    nombre: "Maderoterapia por zona",
    precio: 450,
    foto: fotoMaderoZona,
    alt: "Rodillo de madera aplicado en la espalda alta durante una sesión de maderoterapia",
    resumen: "Maderoterapia enfocada en la zona del cuerpo que quieres trabajar.",
    queEs:
      "Es un masaje que se realiza con instrumentos de madera de distintas formas, como rodillos, aplicados sobre una zona específica del cuerpo.",
    paraQueSirve:
      "Para trabajar una zona concreta, como abdomen, piernas, glúteos o brazos, como parte de tus objetivos estéticos y de bienestar.",
    beneficios: [
      "Sensación de ligereza en la zona tratada",
      "Acompañar tus objetivos estéticos de modelado",
      "Relajación durante la sesión",
    ],
    paraQuien:
      "Para quien quiere enfocarse en una zona en particular y complementar sus hábitos de cuidado personal.",
    porQue:
      "Te permite concentrar la sesión donde más te interesa. Si buscas constancia, el paquete de 5 sesiones es la opción más conveniente.",
    precauciones:
      "La presión se ajusta a tu tolerancia. Los resultados estéticos varían de persona a persona y dependen de la constancia y de tus hábitos. Si tienes várices, problemas de circulación, estás embarazada o tienes alguna condición de salud, coméntalo antes de agendar.",
  },
  {
    id: "maderoterapia-cuerpo-completo",
    categoria: "maderoterapia",
    nombre: "Maderoterapia cuerpo completo",
    precio: 650,
    foto: fotoMaderoCuerpo,
    alt: "Instrumento de madera recorriendo la espalda durante una maderoterapia",
    resumen: "La experiencia completa de maderoterapia, de pies a cabeza.",
    queEs:
      "Es una sesión de masaje con instrumentos de madera que recorre todo el cuerpo, adaptando cada instrumento a la zona que se trabaja.",
    paraQueSirve:
      "Para quien busca una sesión integral que combine el cuidado estético del cuerpo con un momento de relajación.",
    beneficios: [
      "Sensación de ligereza en todo el cuerpo",
      "Acompañar tus objetivos estéticos de forma integral",
      "Bienestar y relajación general",
    ],
    paraQuien:
      "Para quien quiere trabajar varias zonas en una misma sesión o vivir la maderoterapia de forma completa.",
    porQue: "Atiende todo el cuerpo en una sola cita y en la comodidad de tu casa.",
    precauciones:
      "La presión se ajusta a tu tolerancia. Los resultados estéticos varían de persona a persona. Si tienes várices, problemas de circulación, estás embarazada o tienes alguna condición de salud, coméntalo antes de agendar.",
  },
  {
    id: "maderoterapia-paquete-5-sesiones",
    categoria: "maderoterapia",
    nombre: "Paquete de 5 sesiones de maderoterapia por zona",
    precio: 1250,
    notaPrecio: "Equivale a $250 MXN por sesión",
    foto: fotoMaderoPaquete,
    alt: "Rodillo de madera para maderoterapia sobre la espalda",
    resumen: "Cinco sesiones de maderoterapia en una zona, para darle continuidad a tu cuidado.",
    queEs:
      "Es un paquete de cinco sesiones de maderoterapia enfocadas en una misma zona del cuerpo.",
    paraQueSirve:
      "Para darle continuidad al tratamiento. En maderoterapia, la constancia es lo que permite acompañar mejor tus objetivos.",
    beneficios: [
      "Continuidad en el cuidado de una zona",
      "Cinco sesiones dedicadas a la misma zona",
      "Mejor precio por sesión que reservar cada una por separado",
    ],
    paraQuien:
      "Para quien ya decidió incluir la maderoterapia en su rutina y quiere trabajar una zona de manera constante.",
    porQue:
      "Cada sesión del paquete equivale a $250 MXN, frente a $450 MXN de una sesión por zona reservada por separado.",
    precauciones:
      "Los resultados estéticos varían de persona a persona y dependen de la constancia y de tus hábitos. Pregunta por WhatsApp cómo se agendan las sesiones del paquete.",
  },

  // ——— FACIALES ———
  {
    id: "facial-nutritivo",
    categoria: "faciales",
    nombre: "Facial nutritivo",
    precio: 350,
    foto: fotoFacialNutritivo,
    alt: "Aplicación de crema con brocha durante un facial",
    resumen: "Un facial para devolverle a tu piel suavidad y una sensación de confort.",
    queEs:
      "Es un tratamiento facial de cuidado básico, enfocado en limpiar, nutrir e hidratar la piel del rostro.",
    paraQueSirve:
      "Para consentir tu piel cuando se siente opaca, reseca o cansada, y mantenerla cuidada.",
    beneficios: [
      "Piel con aspecto más luminoso",
      "Sensación de suavidad y frescura",
      "Un momento de relajación",
    ],
    paraQuien:
      "Para quien quiere empezar a cuidar su piel o mantenerla entre otros tratamientos.",
    porQue:
      "Es la forma más accesible de incorporar el cuidado facial profesional a tu rutina.",
    precauciones:
      "Si tienes alguna alergia, piel muy sensible o estás usando algún tratamiento dermatológico, coméntalo antes de tu cita.",
  },
  {
    id: "facial-personalizado",
    categoria: "faciales",
    nombre: "Facial personalizado",
    precio: 450,
    foto: fotoFacialPersonalizado,
    alt: "Mascarilla cremosa aplicada en el rostro durante un facial",
    resumen: "Un facial adaptado a lo que tu piel necesita en este momento.",
    queEs:
      "Es un tratamiento facial que se ajusta a las necesidades de tu piel después de conocerla, en lugar de seguir un mismo protocolo para todas las personas.",
    paraQueSirve:
      "Para atender lo que tu piel pide hoy: limpieza, hidratación o un cuidado más específico.",
    beneficios: [
      "Atención pensada para tu tipo de piel",
      "Piel con aspecto más limpio y fresco",
      "Un cuidado ajustado a tu piel, no uno genérico",
    ],
    paraQuien:
      "Para quien no sabe exactamente qué tratamiento necesita o tiene necesidades particulares en su piel.",
    porQue: "Porque cada piel es distinta y el tratamiento se adapta a la tuya.",
    precauciones:
      "Si tienes alguna alergia, piel muy sensible o estás usando algún tratamiento dermatológico, coméntalo antes de tu cita.",
  },
  {
    id: "facial-despigmentante",
    categoria: "faciales",
    nombre: "Facial despigmentante",
    precio: 600,
    foto: fotoDespigmentante,
    alt: "Manos sosteniendo un frasco gotero de cuidado de la piel",
    resumen: "Cuidado facial enfocado en las manchas y el tono irregular.",
    queEs:
      "Es un tratamiento facial orientado a pieles con manchas o tono desigual, por ejemplo las asociadas al sol o al paso del tiempo.",
    paraQueSirve:
      "Para trabajar en el aspecto de las manchas y buscar un tono de piel más uniforme con el paso de las sesiones.",
    beneficios: [
      "Aspecto de tono más uniforme",
      "Piel con apariencia más luminosa",
      "Acompañamiento para cuidar la piel del sol",
    ],
    paraQuien:
      "Para quien tiene manchas en el rostro o tono irregular y quiere atenderlas con constancia.",
    porQue:
      "Es el facial pensado específicamente para el cuidado de la pigmentación.",
    precauciones:
      "Antes de agendar, cuéntanos por WhatsApp cómo es tu piel y qué tipo de manchas tienes. Las manchas pueden volver a aparecer, por lo que el protector solar diario y la constancia son esenciales. Los resultados varían de persona a persona. Si tienes melasma o manchas que cambian de forma o color, te recomendamos consultar también con un dermatólogo.",
  },
  {
    id: "facial-piel-madura",
    categoria: "faciales",
    nombre: "Facial para piel madura",
    precio: 600,
    foto: fotoPielMadura,
    alt: "Mujer madura aplicando crema hidratante en el cuello",
    resumen: "Un facial que atiende las necesidades de la piel con el paso de los años.",
    queEs:
      "Es un tratamiento facial pensado para la piel madura, que con el tiempo tiende a sentirse más seca y a perder luminosidad.",
    paraQueSirve:
      "Para hidratar, nutrir y darle a tu piel un aspecto más descansado y luminoso.",
    beneficios: [
      "Sensación de piel hidratada y confortable",
      "Aspecto más luminoso y descansado",
      "Un momento de cuidado dedicado a ti",
    ],
    paraQuien:
      "Para quien nota su piel más seca, opaca o con líneas de expresión y quiere cuidarla de forma específica.",
    porQue:
      "Atiende de manera específica los cambios de la piel con la edad, con un enfoque de cuidado y no de promesas.",
    precauciones:
      "No sustituye procedimientos médicos. Si tienes alguna alergia, piel muy sensible o estás usando algún tratamiento dermatológico, coméntalo antes de tu cita.",
  },
  {
    id: "facial-personalizado-contorno-ojos",
    categoria: "faciales",
    nombre: "Facial personalizado + contorno de ojos",
    precio: 550,
    foto: fotoContornoOjos,
    alt: "Mujer con parches en el contorno de ojos y toalla en el cabello",
    resumen: "El facial personalizado, con atención especial a la zona de los ojos.",
    queEs:
      "Es el facial personalizado, adaptado a las necesidades de tu piel, más un cuidado dedicado al contorno de ojos.",
    paraQueSirve:
      "Para atender tu piel y, además, una de las zonas más delicadas del rostro, donde suelen notarse el cansancio y la falta de descanso.",
    beneficios: [
      "Atención pensada para tu tipo de piel",
      "Mirada con aspecto más descansado",
      "Sensación de frescura en el contorno de ojos",
    ],
    paraQuien:
      "Para quien nota su mirada cansada o quiere un cuidado facial más completo.",
    porQue:
      "Suma en una sola cita el facial personalizado y el cuidado de la zona de los ojos.",
    precauciones:
      "Si usas lentes de contacto, tienes alguna alergia o piel sensible en la zona de los ojos, coméntalo antes de tu cita.",
  },

  // ——— CORPORALES ———
  {
    id: "yesoterapia",
    categoria: "corporales",
    nombre: "Yesoterapia",
    precio: 600,
    foto: fotoYesoterapia,
    alt: "Aplicación de vendas en la pierna durante un tratamiento corporal",
    resumen: "Tratamiento corporal con vendas de yeso para acompañar tus objetivos estéticos.",
    queEs:
      "Es un tratamiento corporal en el que se colocan vendas con yeso sobre zonas como abdomen, cintura o piernas, que se dejan actuar y después se retiran.",
    paraQueSirve:
      "Para acompañar tus objetivos estéticos de contorno y la sensación de firmeza de la piel.",
    beneficios: [
      "Sensación de piel más firme",
      "Acompañar tus objetivos de contorno corporal",
      "Complementar otros tratamientos corporales",
    ],
    paraQuien:
      "Para quien busca un tratamiento corporal estético y quiere complementar sus hábitos de alimentación y actividad física.",
    porQue:
      "Es un tratamiento corporal que recibes en casa, sin traslados después de la sesión.",
    precauciones:
      "Antes de agendar, cuéntanos por WhatsApp la zona que quieres tratar y si tienes alguna condición de salud. Los resultados son variables, no son permanentes y no sustituyen una alimentación equilibrada ni la actividad física. No se recomienda durante el embarazo ni con problemas de circulación, heridas o piel irritada en la zona; coméntalo antes de agendar.",
  },
];

export const tratamientosPorCategoria = (id: CategoriaId) =>
  tratamientos.filter((t) => t.categoria === id);
