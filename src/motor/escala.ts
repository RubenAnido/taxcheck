import type { Tramo } from "@/valores/tipos";
import { D, centimos } from "./dinero";

/**
 * Aplica una escala por tramos: cada tipo grava solo la parte de la base que
 * cae en su tramo. A la cuota que la norma da para los tramos anteriores se
 * le suma la del último, y se redondea al céntimo.
 */
export function aplicarEscala(base: D, escala: { tramos: Tramo[] }): D {
  let desde = new D(0);
  for (const { hasta, tipo, cuotaPrevia } of escala.tramos) {
    if (hasta === null || base.lte(hasta)) {
      return centimos(base.minus(desde).times(tipo).div(100).plus(cuotaPrevia));
    }
    desde = new D(hasta);
  }
  throw new RangeError("La escala no tiene un último tramo abierto");
}
