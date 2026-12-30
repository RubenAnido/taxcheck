import type { Fuente } from "@/valores/tipos";

/** Un paso del cálculo, con todo lo necesario para explicarlo. */
export interface Paso {
  id: string;
  nombre: string;
  /** Qué es, en una frase y sin tecnicismos. */
  queEs: string;
  /** Importe con dos decimales, por ejemplo "1234.50". */
  importe: string;
  /** La cuenta, con los datos de la persona. */
  operacion: string;
  /** Por qué se aplica en este caso, o por qué no. */
  motivo: string;
  /** Quién lo paga y quién lo recibe, si es un pago. */
  destino?: string;
  fuentes: Fuente[];
  exactitud: "exacto" | "estimado";
}

/** Escribe un importe como en España: 1.234,50 €. */
export function euros(importe: string): string {
  const [entero = "0", decimales = "00"] = importe.replace("-", "").split(".");
  const signo = importe.startsWith("-") ? "−" : "";
  return `${signo}${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${decimales.padEnd(2, "0")}\u00a0€`;
}
