import Decimal from "decimal.js";

// Copia propia: nadie de fuera puede cambiar la precisión ni el redondeo.
export const D = Decimal.clone({ precision: 40, rounding: Decimal.ROUND_HALF_UP });
export type D = Decimal;

/** Redondea al céntimo; medio céntimo sube. */
export const centimos = (x: Decimal.Value): D => new D(x).toDecimalPlaces(2);

/** Importe con dos decimales y punto, por ejemplo "1234.50". */
export const texto = (x: D): string => x.toFixed(2);

/**
 * Lee un importe escrito como texto: cero o más, con dos decimales como mucho.
 * Se usa texto porque los números normales de JavaScript pierden céntimos.
 */
export function leerImporte(nombre: string, valor: string): D {
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(valor)) {
    throw new RangeError(`${nombre}: «${valor}» no es un importe válido`);
  }
  return new D(valor);
}
