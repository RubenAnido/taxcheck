import type { Fuente, ValoresCotizacion } from "@/valores/tipos";
import { D, centimos, leerImporte, texto } from "./dinero";
import type { DatosRenta, ResultadoRenta } from "./renta";

export type Destino =
  | "persona"
  | "comunidad"
  | "estado"
  /** Las dos cuotas juntas, cuando hay deducción por salario mínimo. */
  | "irpf"
  | "seguridad-social"
  | "empresa";

export interface Parte {
  id: Destino;
  importe: string;
  /** Sobre el total, con un decimal. La suma da siempre "100.0". */
  porcentaje: string;
  exactitud: "exacto" | "estimado";
}

export interface ConceptoCotizado {
  nombre: string;
  paraQue: string;
  empresa: string;
  trabajador: string;
}

export interface Cotizacion {
  conceptos: ConceptoCotizado[];
  empresa: string;
  trabajador: string;
  fuentes: Fuente[];
}

export interface Reparto {
  partes: Parte[];
  total: string;
  /** Hay una parte estimada en el total. */
  estimado: boolean;
  /**
   * Las cuotas que forman el IRPF, si hay deducción por salario mínimo: la ley
   * la resta de la suma, no de la parte del Estado ni de la comunidad.
   */
  desgloseIrpf: { comunidad: string; estado: string; deduccion: string } | null;
  /** Qué parte del IRPF es de cada uno, antes de esa deducción. `null` si no hay IRPF. */
  irpf: { estado: string; comunidad: string } | null;
  especie: string;
  /** Intereses, dividendos y ganancias al vender, sin los gastos del banco. */
  ahorro: string;
  /** Lo cotizado con el paro, que no entra en el cuadro de cotización. */
  cotizadoEnParo: string;
  /** `null` si ninguna empresa descontó Seguridad Social: no hay de dónde estimar. */
  cotizacion: Cotizacion | null;
}

const cero = new D(0);
const sumar = (xs: D[]) => xs.reduce((a, b) => a.plus(b), cero);

/** Porcentajes con un decimal que suman 100: lo que falta va a los más cercanos. */
function porcentajes(importes: D[], total: D): string[] {
  if (total.isZero()) return importes.map(() => "0.0");
  const decimas = importes.map((x) => x.times(1000).div(total));
  const enteras = decimas.map((x) => x.floor());
  const faltan = new D(1000).minus(sumar(enteras)).toNumber();
  const orden = decimas
    .map((x, i) => ({ i, resto: x.minus(enteras[i]!) }))
    .sort((a, b) => b.resto.comparedTo(a.resto))
    .slice(0, faltan)
    .map((x) => x.i);
  return enteras.map((x, i) => x.plus(orden.includes(i) ? 1 : 0).div(10).toFixed(1));
}

interface Estimacion {
  /** Por concepto, en el orden de los valores; la solidaridad va al final. */
  empresa: D[];
  trabajador: D[];
}

/**
 * Deduce de lo que cotizó la persona lo que puso la empresa. Supone contrato
 * indefinido y, si pasa del tope, que cobró lo mismo todos los meses del año.
 */
function estimarEmpresa(cotizado: D, ingresos: D, v: ValoresCotizacion): Estimacion {
  const tipoTrabajador = sumar(v.conceptos.map((c) => new D(c.tipos.trabajador)));
  const topeAnual = new D(v.tope.mensual).times(12);
  const base = D.min(topeAnual, cotizado.times(100).div(tipoTrabajador));

  // Lo cotizado de más es solidaridad: se deshace tramo a tramo.
  let resto = cotizado.minus(base.times(tipoTrabajador).div(100));
  let exceso = D.max(cero, ingresos.minus(topeAnual));
  let desde = topeAnual;
  let solidaridadEmpresa = cero;
  let solidaridadTrabajador = cero;
  for (const { hasta, tipos } of v.solidaridad.tramos) {
    const ancho = hasta === null ? exceso : new D(hasta).times(12).minus(desde);
    const parte = D.min(ancho, exceso, D.max(cero, resto).times(100).div(tipos.trabajador));
    const pagado = parte.times(tipos.trabajador).div(100);
    solidaridadTrabajador = solidaridadTrabajador.plus(pagado);
    solidaridadEmpresa = solidaridadEmpresa.plus(parte.times(tipos.empresa).div(100));
    resto = resto.minus(pagado);
    exceso = exceso.minus(parte);
    if (hasta !== null) desde = new D(hasta).times(12);
  }

  const parteDe = (tipo: string) => centimos(base.times(tipo).div(100));
  const empresa = [
    ...v.conceptos.map((c) => parteDe(c.tipos.empresa)),
    centimos(solidaridadEmpresa),
  ];
  const trabajador = [
    ...v.conceptos.map((c) => parteDe(c.tipos.trabajador)),
    centimos(solidaridadTrabajador),
  ];
  // Lo que pagó la persona es un dato: el primer concepto absorbe el redondeo.
  trabajador[0] = trabajador[0]!.plus(cotizado.minus(sumar(trabajador)));
  return { empresa, trabajador };
}

function cotizacionDe(datos: DatosRenta, r: ResultadoRenta, v: ValoresCotizacion): Cotizacion | null {
  const estimaciones = datos.pagadores.flatMap((p, i) => {
    const cotizado = leerImporte("Seguridad Social", p.seguridadSocial);
    if (p.tipo !== "empresa" || cotizado.isZero()) return [];
    return [estimarEmpresa(cotizado, new D(r.retenciones[i]!.ingresos), v)];
  });
  if (estimaciones.length === 0) return null;
  const columna = (lado: keyof Estimacion, i: number) =>
    sumar(estimaciones.map((x) => x[lado][i]!));
  const filas = [
    ...v.conceptos,
    { nombre: "Cuota de solidaridad", paraQue: "Pensiones, por la parte del sueldo que pasa del tope" },
  ].map(({ nombre, paraQue }, i) => ({
    nombre,
    paraQue,
    empresa: columna("empresa", i),
    trabajador: columna("trabajador", i),
  }));
  const conSolidaridad = !filas.at(-1)!.empresa.isZero();
  const fuentes = [
    ...v.conceptos.map((c) => c.fuente),
    v.tope.fuente,
    ...(conSolidaridad ? [v.solidaridad.fuente] : []),
  ];
  return {
    conceptos: (conSolidaridad ? filas : filas.slice(0, -1)).map((f) => ({
      ...f,
      empresa: texto(f.empresa),
      trabajador: texto(f.trabajador),
    })),
    empresa: texto(sumar(filas.map((f) => f.empresa))),
    trabajador: texto(sumar(filas.map((f) => f.trabajador))),
    fuentes: fuentes.filter((f, i) => fuentes.findIndex((g) => g.norma === f.norma) === i),
  };
}

/** A dónde va cada euro: lo cobrado más lo que la empresa cotizó aparte. */
export function calcularReparto(
  datos: DatosRenta,
  r: ResultadoRenta,
  v: ValoresCotizacion,
): Reparto {
  if (r.ejercicio !== v.ejercicio) {
    throw new RangeError("La renta y la cotización son de años distintos");
  }
  const cotizacion = cotizacionDe(datos, r, v);
  const ingresos = new D(r.ingresosIntegros);
  const previo = new D(r.rendimientoPrevio);
  const ahorro = new D(r.ahorro?.integro ?? 0).minus(r.ahorro?.gastos ?? 0);
  const impuesto = new D(r.impuesto);
  const estado = new D(r.cuotaEstatal);
  const comunidad = new D(r.cuotaLiquidaAutonomica);
  const deduccion = new D(r.deduccionSalarioMinimo);

  const lista: { id: Destino; importe: D; exactitud: Parte["exactitud"] }[] = [
    { id: "persona", importe: previo.plus(ahorro).minus(impuesto), exactitud: "exacto" },
  ];
  if (deduccion.gt(0)) {
    lista.push({ id: "irpf", importe: impuesto, exactitud: "exacto" });
  } else {
    lista.push({ id: "comunidad", importe: comunidad, exactitud: "exacto" });
    lista.push({ id: "estado", importe: estado, exactitud: "exacto" });
  }
  lista.push({ id: "seguridad-social", importe: ingresos.minus(previo), exactitud: "exacto" });
  if (cotizacion) {
    lista.push({ id: "empresa", importe: new D(cotizacion.empresa), exactitud: "estimado" });
  }
  const total = sumar(lista.map((x) => x.importe));
  const pct = porcentajes(lista.map((x) => x.importe), total);

  const cuotas = estado.plus(comunidad);
  const pctIrpf = porcentajes([estado, comunidad], cuotas);
  const enParo = datos.pagadores.filter((p) => p.tipo === "paro");
  return {
    partes: lista.map((x, i) => ({ ...x, importe: texto(x.importe), porcentaje: pct[i]! })),
    total: texto(total),
    estimado: cotizacion !== null,
    desgloseIrpf: deduccion.gt(0)
      ? { comunidad: texto(comunidad), estado: texto(estado), deduccion: texto(deduccion) }
      : null,
    irpf: cuotas.isZero() ? null : { estado: pctIrpf[0]!, comunidad: pctIrpf[1]! },
    especie: texto(sumar(datos.pagadores.map((p) => leerImporte("Especie", p.especie)))),
    ahorro: texto(ahorro),
    cotizadoEnParo: texto(
      sumar(enParo.map((p) => leerImporte("Seguridad Social", p.seguridadSocial))),
    ),
    cotizacion,
  };
}
