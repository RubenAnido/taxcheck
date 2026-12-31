import type { Fuente, ValoresAlquiler } from "@/valores/tipos";
import { D, centimos, leerImporte, texto } from "./dinero";
import { euros } from "./explicacion";
import type { ResultadoRenta } from "./renta";

export interface DatosAlquiler {
  /** Lo pagado en el año, sin fianza. */
  anual: string;
  /** De ello, lo pagado desde que la deducción entró en vigor. */
  desdeVigor: string;
  /** Dueño de otra vivienda a menos de 50 km durante más de medio año. */
  otraVivienda: boolean;
}

export interface EscenarioAlquiler {
  nombre: string;
  ahorro: string;
  /** Cómo quedaría la declaración. Positivo: a pagar. */
  resultado: string;
}

export interface ResultadoAlquiler {
  /** Vacío si no corresponde: el motivo dice por qué. */
  escenarios: EscenarioAlquiler[];
  motivo: string;
  fuentes: Fuente[];
}

const e = (x: D) => euros(texto(x));

/**
 * Deducción por alquiler, aparte del resultado: no está claro qué pagos cuentan.
 * Vale para declaración individual y sin reducciones en la base, como el resto.
 */
export function calcularAlquiler(
  datos: DatosAlquiler,
  r: ResultadoRenta,
  v: ValoresAlquiler,
): ResultadoAlquiler {
  if (r.ejercicio !== v.ejercicio) {
    throw new RangeError("La renta y la deducción por alquiler son de años distintos");
  }
  const anual = leerImporte("Alquiler del año", datos.anual);
  const desdeVigor = leerImporte("Alquiler desde la entrada en vigor", datos.desdeVigor);
  if (desdeVigor.gt(anual)) {
    throw new RangeError("El alquiler desde la entrada en vigor no puede superar al del año");
  }
  // La base imponible es la suma de las dos: la general y la del ahorro.
  const base = new D(r.baseLiquidable).plus(r.ahorro?.base ?? 0);
  const no = (motivo: string): ResultadoAlquiler => ({ escenarios: [], motivo, fuentes: v.fuentes });

  if (datos.otraVivienda) {
    return no("No se aplica si durante más de medio año tienes otra vivienda a menos de 50 km.");
  }
  if (base.gte(v.limite)) {
    return no(
      `No se aplica: tributas por ${e(base)}, y tendría que ser por menos de ${e(new D(v.limite))}.`,
    );
  }
  // Solo baja la parte del Estado. Tampoco puede dejar el impuesto por debajo de
  // cero: la ley no aclara cómo se combina con la deducción por salario mínimo.
  const maximo = D.min(r.cuotaEstatal, r.impuesto);
  if (maximo.isZero()) {
    return no("No te ahorra nada: esta deducción baja la parte del Estado, y ya no te queda por pagar.");
  }

  const exceso = D.max(0, base.minus(v.hastaMaxima));
  const baseMaxima = centimos(new D(v.baseMaxima).minus(exceso.times(v.coeficiente)));
  const deduccion = (pagado: D) => centimos(D.min(pagado, baseMaxima).times(v.porcentaje).div(100));
  const escenario = (nombre: string, pagado: D): EscenarioAlquiler => {
    const ahorro = D.min(deduccion(pagado), maximo);
    return { nombre, ahorro: texto(ahorro), resultado: texto(new D(r.resultado).minus(ahorro)) };
  };
  const recorte = exceso.isZero()
    ? ""
    : ` Ese máximo baja cuanto más ganas: el general es de ${e(new D(v.baseMaxima))}.`;
  const tope = deduccion(anual).gt(maximo)
    ? ` No puede pasar de ${e(maximo)}, que es ${maximo.eq(r.cuotaEstatal) ? "tu impuesto para el Estado" : "el impuesto que te queda"}.`
    : "";
  return {
    escenarios: v.dudaDesde
      ? [
          escenario(`Si cuentan todos los pagos de ${v.ejercicio}`, anual),
          escenario(`Si solo cuentan desde el ${v.dudaDesde}`, desdeVigor),
        ]
      : [escenario(`Pagos de ${v.ejercicio}`, anual)],
    motivo: `Es el ${v.porcentaje} % de lo que pagaste, contando como mucho ${e(baseMaxima)} de alquiler.${recorte}${tope}`,
    fuentes: v.fuentes,
  };
}
