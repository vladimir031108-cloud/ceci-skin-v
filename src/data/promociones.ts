/*
 * Paquetes y promociones. Para publicar una promoción nueva, agrega un objeto a este arreglo:
 * la sección «Paquetes» la muestra sola, con su botón de WhatsApp. Para retirarla, bórrala
 * o pon `activa: false`. No publiques descuentos que no estén confirmados por la propietaria.
 */
export interface Promocion {
  id: string;
  activa: boolean;
  etiqueta: string; // p. ej. «Paquete», «Promoción del mes»
  titulo: string;
  descripcion: string;
  precio: number;
  notaPrecio?: string;
  /** Ahorro calculado a partir de precios confirmados (nunca un descuento inventado). */
  ahorro?: string;
  incluye: string[];
  /** Id del tratamiento para preseleccionarlo en la solicitud (opcional). */
  tratamientoId?: string;
  /** Texto opcional de vigencia, solo si la propietaria la confirma. */
  vigencia?: string;
}

export const promociones: Promocion[] = [
  {
    id: "paquete-maderoterapia-5",
    activa: true,
    etiqueta: "Paquete",
    titulo: "Maderoterapia · 5 sesiones por zona",
    descripcion:
      "Cinco sesiones de maderoterapia en la zona que elijas, para darle continuidad a tu cuidado.",
    precio: 1250,
    notaPrecio: "$250 MXN por sesión",
    // 5 × $450 (sesión individual por zona) = $2,250 → diferencia de $1,000.
    ahorro: "Pagas $1,000 MXN menos que reservando 5 sesiones por separado",
    incluye: [
      "5 sesiones de maderoterapia por zona",
      "Atención a domicilio",
    ],
    tratamientoId: "maderoterapia-paquete-5-sesiones",
  },
];
