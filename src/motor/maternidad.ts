import type { ValoresEstado } from "@/valores/tipos";
import { D, centimos, leerImporte } from "./dinero";
import { euros } from "./explicacion";

/** Solo si la persona cumple las condiciones: el motor no puede comprobarlas. */
export interface DatosMaternidad {
  /** Mes en que nació el hijo, de 1 a 12. */
  mesNacimiento: number;
  /**
   * Mes de este año en que se llegó a 30 días cotizados, si el derecho nació
   * después del parto. `null` si ya se tenía al nacer o antes de este año.
   */
  altaPosterior: number | null;
  /** Lo que Hacienda ya pagó por adelantado. */
  anticipado: string;
  guarderia: { meses: number; gasto: string } | null;
}

export interface MesesMaternidad {
  deduccion: number;
  /** Los que pueden contar como mucho para la guardería. */
  guarderia: number;
}

const esMes = (m: number) => Number.isInteger(m) && m >= 1 && m <= 12;

/**
 * Meses con derecho: cuenta entero el del nacimiento y no cuenta el del tercer
 * cumpleaños. Ese año la guardería vale hasta el mes anterior al colegio, aunque
 * los cumpla después. Comprobado con Renta WEB Open de 2025 el 30-12-2026.
 */
export function mesesDeMaternidad(
  anoNacimiento: number,
  { mesNacimiento, altaPosterior }: Pick<DatosMaternidad, "mesNacimiento" | "altaPosterior">,
  ejercicio: number,
  v: ValoresEstado["maternidad"],
): MesesMaternidad {
  const edad = ejercicio - anoNacimiento;
  if (edad < 0 || edad > v.menorDe) return { deduccion: 0, guarderia: 0 };
  const nace = edad === 0 ? mesNacimiento : 1;
  const desde = Math.max(nace, altaPosterior ?? 1);
  const cumple = edad === v.menorDe;
  const hasta = cumple ? mesNacimiento - 1 : 12;
  const hastaGuarderia = cumple ? v.ultimoMesGuarderia : 12;
  const deduccion = Math.max(0, hasta - desde + 1);
  // Si el alta llegó tras el tercer cumpleaños, nunca hubo derecho.
  const sinDerecho = altaPosterior !== null && deduccion === 0;
  return { deduccion, guarderia: sinDerecho ? 0 : Math.max(0, hastaGuarderia - desde + 1) };
}

export interface MaternidadPorHijo {
  deduccion: InstanceType<typeof D>;
  guarderia: InstanceType<typeof D>;
  operacion: string;
}

const meses = (n: number) => (n === 1 ? "1 mes" : `${n} meses`);

export function maternidadPorHijo(
  anoNacimiento: number,
  datos: DatosMaternidad,
  ejercicio: number,
  v: ValoresEstado["maternidad"],
): MaternidadPorHijo {
  const { mesNacimiento, altaPosterior, guarderia } = datos;
  if (!esMes(mesNacimiento) || (altaPosterior !== null && !esMes(altaPosterior))) {
    throw new RangeError("Mes no válido en la deducción por maternidad");
  }
  if (altaPosterior !== null && anoNacimiento === ejercicio && altaPosterior < mesNacimiento) {
    throw new RangeError("El alta posterior al nacimiento no puede ser de un mes anterior");
  }
  const maximo = mesesDeMaternidad(anoNacimiento, datos, ejercicio, v);
  const e = (x: InstanceType<typeof D>) => euros(x.toFixed(2));

  const base = new D(v.porMes).times(maximo.deduccion);
  const extra = altaPosterior !== null && maximo.deduccion > 0 ? new D(v.altaPosterior) : new D(0);
  let operacion = `${meses(maximo.deduccion)} × ${e(new D(v.porMes))} = ${e(base)}`;
  if (extra.gt(0)) operacion += ` + ${e(extra)} por darte de alta después del parto`;

  let ayuda = new D(0);
  if (guarderia) {
    if (!Number.isInteger(guarderia.meses) || guarderia.meses < 0 || guarderia.meses > maximo.guarderia) {
      throw new RangeError(`Los meses de guardería no pueden pasar de ${maximo.guarderia}`);
    }
    const gasto = leerImporte("Gasto de guardería", guarderia.gasto);
    const porMeses = centimos(new D(v.guarderiaAnual).times(guarderia.meses).div(12));
    ayuda = D.min(porMeses, gasto);
    operacion += ` + ${e(ayuda)} por la guardería (${
      gasto.lt(porMeses)
        ? "lo que pagaste"
        : `${meses(guarderia.meses)} de los 12 que dan ${e(new D(v.guarderiaAnual))}`
    })`;
  }
  return { deduccion: base.plus(extra), guarderia: ayuda, operacion };
}
