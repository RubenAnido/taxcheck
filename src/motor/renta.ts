import type {
  Escala,
  Fuente,
  MinimoContribuyente,
  ValoresComunidad,
  ValoresEstado,
} from "@/valores/tipos";
import { D, centimos, leerImporte, texto } from "./dinero";
import { aplicarEscala } from "./escala";
import { euros, type Paso } from "./explicacion";

/** Totales del certificado de retenciones, como texto: "30000" o "30000.50". */
export interface DatosPagador {
  dinerario: string;
  especie: string;
  /** Lo que la empresa ingresó en Hacienda por la especie. */
  ingresoACuenta: string;
  /** La parte de ese ingreso que la empresa descontó en la nómina. */
  ingresoACuentaRepercutido: string;
  seguridadSocial: string;
  retencion: string;
}

export interface DatosRenta {
  nacimiento: number;
  pagador: DatosPagador;
}

export interface ResultadoRenta {
  ejercicio: number;
  haySimuladorOficial: boolean;
  comunidad: string;
  ingresosIntegros: string;
  rendimientoPrevio: string;
  otrosGastos: string;
  reduccionTrabajo: string;
  baseLiquidable: string;
  minimoEstatal: string;
  minimoAutonomico: string;
  cuotaEstatal: string;
  cuotaAutonomica: string;
  deduccionSalarioMinimo: string;
  /** Impuesto del año, después de deducciones. */
  impuesto: string;
  pagosACuenta: string;
  /** Positivo: a pagar. Negativo: a devolver. */
  resultado: string;
  pasos: Paso[];
}

const cero = new D(0);
const e = (x: D) => euros(texto(x));

function reduccionPorTrabajo(previo: D, v: ValoresEstado["reduccionTrabajo"]): D {
  if (previo.lte(v.hastaMaxima)) return new D(v.maxima);
  if (previo.lte(v.hastaIntermedia)) {
    return centimos(new D(v.maxima).minus(previo.minus(v.hastaMaxima).times(v.coeficiente1)));
  }
  if (previo.lt(v.limite)) {
    const r = new D(v.intermedia).minus(previo.minus(v.hastaIntermedia).times(v.coeficiente2));
    return centimos(D.max(cero, r));
  }
  return cero;
}

function deduccionPorSalarioMinimo(
  integro: D,
  v: ValoresEstado["deduccionSalarioMinimo"],
): D {
  if (integro.gte(v.limite)) return cero;
  const exceso = D.max(cero, integro.minus(v.hastaMaxima));
  return centimos(D.max(cero, new D(v.maxima).minus(exceso.times(v.coeficiente))));
}

function minimoPorEdad(edad: number, v: MinimoContribuyente): D {
  let minimo = new D(v.general);
  // La ley dice «superior a 65 años», pero el simulador oficial aplica el
  // aumento a quien los cumple ese año. Comprobado el 30-12-2026.
  if (edad >= 65) minimo = minimo.plus(v.masDe65);
  if (edad >= 75) minimo = minimo.plus(v.masDe75);
  return minimo;
}

/**
 * La renta de un año para una persona con un solo pagador, sin hijos, en
 * declaración individual y sin otras rentas.
 */
export function calcularRenta(
  datos: DatosRenta,
  estado: ValoresEstado,
  comunidad: ValoresComunidad,
): ResultadoRenta {
  if (estado.ejercicio !== comunidad.ejercicio) {
    throw new RangeError("Los valores del Estado y de la comunidad son de años distintos");
  }
  const edad = estado.ejercicio - datos.nacimiento;
  if (!Number.isInteger(edad) || edad < 16 || edad > 120) {
    throw new RangeError(`Año de nacimiento no válido: ${datos.nacimiento}`);
  }

  const p = datos.pagador;
  const dinerario = leerImporte("Retribución en dinero", p.dinerario);
  const especie = leerImporte("Retribución en especie", p.especie);
  const aCuenta = leerImporte("Ingreso a cuenta", p.ingresoACuenta);
  const repercutido = leerImporte("Ingreso a cuenta repercutido", p.ingresoACuentaRepercutido);
  const seguridadSocial = leerImporte("Seguridad Social", p.seguridadSocial);
  const retencion = leerImporte("IRPF retenido", p.retencion);
  if (repercutido.gt(aCuenta)) {
    throw new RangeError("El ingreso a cuenta repercutido no puede superar al ingreso a cuenta");
  }

  const pasos: Paso[] = [];
  const anotar = (
    paso: Omit<Paso, "importe" | "fuentes" | "exactitud"> & { importe: D; fuentes: Fuente[] },
  ) => pasos.push({ ...paso, importe: texto(paso.importe), exactitud: "exacto" });
  const ley = (articulo: string): Fuente => ({
    ...estado.escalaGeneral.fuente,
    norma: `Ley 35/2006, del IRPF, ${articulo}`,
  });

  // 1. Lo cobrado
  const ingresos = dinerario.plus(especie).plus(aCuenta).minus(repercutido);
  const hayEspecie = especie.gt(0) || aCuenta.gt(0);
  anotar({
    id: "ingresos",
    nombre: "Ingresos del trabajo",
    queEs: "Todo lo que ganaste con tu trabajo en el año, antes de descuentos.",
    importe: ingresos,
    operacion: hayEspecie
      ? `${e(dinerario)} en dinero + ${e(especie)} en especie + ${e(aCuenta)} que tu empresa adelantó a Hacienda por la especie − ${e(repercutido)} que te descontó = ${e(ingresos)}`
      : `${e(dinerario)}, todo en dinero`,
    motivo: hayEspecie
      ? "Lo que se cobra en especie, como un seguro o un coche, también es sueldo y tributa."
      : "El IRPF parte del sueldo bruto, no de lo que llega a tu cuenta.",
    fuentes: [ley("arts. 17 y 43")],
  });

  // 2. Lo que se resta antes de aplicar la escala
  // Con cotizaciones mayores que los ingresos el rendimiento sería negativo:
  // es un caso real pero raro, y aún no se calcula.
  if (seguridadSocial.gt(ingresos)) {
    throw new RangeError("La Seguridad Social no puede superar a los ingresos");
  }
  const previo = ingresos.minus(seguridadSocial);
  anotar({
    id: "seguridad-social",
    nombre: "Seguridad Social que pagaste",
    queEs: "Tus cotizaciones para pensiones, paro, bajas y formación.",
    importe: seguridadSocial,
    operacion: `${e(ingresos)} − ${e(seguridadSocial)} = ${e(previo)}`,
    motivo: "Lo que cotizas no tributa: se resta de los ingresos.",
    destino: "La pagas tú, descontada en la nómina, y la recibe la Seguridad Social.",
    fuentes: [ley("art. 19.2.a")],
  });

  const otrosGastos = D.min(previo, estado.otrosGastosTrabajo.importe);
  const neto = previo.minus(otrosGastos);
  anotar({
    id: "otros-gastos",
    nombre: "Otros gastos del trabajo",
    queEs: "Una cantidad que la ley deja restar por el hecho de trabajar.",
    importe: otrosGastos,
    operacion: `${e(previo)} − ${e(otrosGastos)} = ${e(neto)}`,
    motivo: "Es una cantidad fija para todos los asalariados. No hay que justificarla.",
    fuentes: [estado.otrosGastosTrabajo.fuente],
  });

  const vr = estado.reduccionTrabajo;
  const reduccionTeorica = reduccionPorTrabajo(previo, vr);
  const reduccion = D.min(neto, reduccionTeorica);
  const base = neto.minus(reduccion);
  anotar({
    id: "reduccion-trabajo",
    nombre: "Reducción por rendimientos del trabajo",
    queEs: "Una rebaja de los ingresos que tributan, pensada para sueldos bajos.",
    importe: reduccion,
    operacion: `${e(neto)} − ${e(reduccion)} = ${e(base)}`,
    motivo: previo.lt(vr.limite)
      ? `Tus ingresos menos la Seguridad Social son ${e(previo)}, por debajo del límite de ${e(new D(vr.limite))}. Cuanto más bajos, mayor es la reducción.`
      : `No se aplica: tus ingresos menos la Seguridad Social son ${e(previo)}, y tendrían que ser menos de ${e(new D(vr.limite))}.`,
    fuentes: [vr.fuente],
  });

  // 3. Las dos cuotas
  const cuota = (
    destino: "estado" | "comunidad",
    escala: Escala,
    minimos: MinimoContribuyente,
  ) => {
    const minimo = minimoPorEdad(edad, minimos);
    const sobreBase = aplicarEscala(base, escala);
    const sobreMinimo = aplicarEscala(D.min(base, minimo), escala);
    const importe = sobreBase.minus(sobreMinimo);
    const nombre = destino === "estado" ? "el Estado" : `la ${comunidad.nombre}`;
    anotar({
      id: `cuota-${destino}`,
      nombre: `Impuesto para ${nombre}`,
      queEs:
        "Tu IRPF se calcula dos veces, con dos escalas: una es del Estado y otra de tu comunidad. Esta es una de las dos partes.",
      importe,
      operacion: `Escala sobre ${e(base)}: ${e(sobreBase)}. Escala sobre tu mínimo personal de ${e(minimo)}: ${e(sobreMinimo)}. Diferencia: ${e(importe)}`,
      motivo:
        "El mínimo personal no se resta de tus ingresos: se calcula cuánto impuesto le tocaría y eso es lo que te ahorras.",
      destino: `Lo pagas tú y lo recibe ${nombre}.`,
      fuentes: [escala.fuente, minimos.fuente],
    });
    return { minimo, importe };
  };
  const cuotaEstado = cuota("estado", estado.escalaGeneral, estado.minimoContribuyente);
  const cuotaComunidad = cuota(
    "comunidad",
    comunidad.escalaGeneral,
    comunidad.minimoContribuyente,
  );
  const suma = cuotaEstado.importe.plus(cuotaComunidad.importe);

  // 4. La deducción ligada al salario mínimo
  const vd = estado.deduccionSalarioMinimo;
  const deduccionTeorica = deduccionPorSalarioMinimo(ingresos, vd);
  const deduccion = D.min(suma, deduccionTeorica);
  const impuesto = suma.minus(deduccion);
  anotar({
    id: "deduccion-salario-minimo",
    nombre: "Deducción ligada al salario mínimo",
    queEs: "Una rebaja directa del impuesto para quien gana el salario mínimo o poco más.",
    importe: deduccion,
    operacion: `${e(suma)} − ${e(deduccion)} = ${e(impuesto)}`,
    motivo: ingresos.gte(vd.limite)
      ? `No se aplica: tus ingresos son ${e(ingresos)}, y tendrían que ser menos de ${e(new D(vd.limite))}.`
      : deduccionTeorica.gt(suma)
        ? `Te corresponderían ${e(deduccionTeorica)}, pero no puede superar a tu impuesto, que es de ${e(suma)}.`
        : `Tus ingresos son ${e(ingresos)}, por debajo del límite de ${e(new D(vd.limite))}. Se resta del total, no de la parte del Estado o de la comunidad.`,
    fuentes: [vd.fuente],
  });

  // 5. Lo ya pagado
  const pagado = retencion.plus(aCuenta);
  const resultado = impuesto.minus(pagado);
  anotar({
    id: "resultado",
    nombre: resultado.gt(0) ? "A pagar" : resultado.lt(0) ? "A devolver" : "Ni a pagar ni a devolver",
    queEs: "La diferencia entre el impuesto del año y lo que ya pagaste por adelantado.",
    importe: resultado.abs(),
    operacion: `${e(impuesto)} de impuesto − ${e(pagado)} ya pagados`,
    motivo: resultado.gt(0)
      ? "Durante el año te retuvieron menos de lo que te correspondía."
      : resultado.lt(0)
        ? "Durante el año te retuvieron más de lo que te correspondía."
        : "Te retuvieron justo lo que te correspondía.",
    fuentes: [ley("art. 79")],
  });

  return {
    ejercicio: estado.ejercicio,
    haySimuladorOficial: estado.haySimuladorOficial,
    comunidad: comunidad.nombre,
    ingresosIntegros: texto(ingresos),
    rendimientoPrevio: texto(previo),
    otrosGastos: texto(otrosGastos),
    reduccionTrabajo: texto(reduccion),
    baseLiquidable: texto(base),
    minimoEstatal: texto(cuotaEstado.minimo),
    minimoAutonomico: texto(cuotaComunidad.minimo),
    cuotaEstatal: texto(cuotaEstado.importe),
    cuotaAutonomica: texto(cuotaComunidad.importe),
    deduccionSalarioMinimo: texto(deduccion),
    impuesto: texto(impuesto),
    pagosACuenta: texto(pagado),
    resultado: texto(resultado),
    pasos,
  };
}
