import type {
  Escala,
  Fuente,
  MinimoContribuyente,
  MinimoHijos,
  ValoresComunidad,
  ValoresEstado,
} from "@/valores/tipos";
import { D, centimos, leerImporte, texto } from "./dinero";
import { aplicarEscala } from "./escala";
import { euros, type Paso } from "./explicacion";
import { maternidadPorHijo, type DatosMaternidad } from "./maternidad";

/** Totales del certificado de retenciones, como texto: "30000" o "30000.50". */
export interface DatosPagador {
  /** El paro cuenta como ingreso del trabajo, pero no como trabajo efectivo. */
  tipo: "empresa" | "paro";
  dinerario: string;
  especie: string;
  /** Lo que la empresa ingresó en Hacienda por la especie. */
  ingresoACuenta: string;
  /** La parte de ese ingreso que la empresa descontó en la nómina. */
  ingresoACuentaRepercutido: string;
  seguridadSocial: string;
  retencion: string;
}

export interface DatosHijo {
  nacimiento: number;
  /** "mitad" si el otro progenitor también tiene derecho al mínimo. */
  reparto: "entero" | "mitad";
  /** Si la persona tiene derecho a la deducción por maternidad por este hijo. */
  maternidad?: DatosMaternidad | null;
}

/** Intereses y dividendos de España, con lo que dicen los certificados del banco. */
export interface DatosAhorro {
  intereses: string;
  dividendos: string;
  /** Solo administración y depósito de acciones, fondos o bonos. */
  gastos: string;
  retencion: string;
}

/** Ventas de acciones, fondos y criptomonedas, con las cuentas ya hechas. */
export interface DatosVentas {
  gananciasFondos: string;
  /** Acciones, fondos cotizados y criptomonedas: no llevan retención. */
  gananciasOtras: string;
  perdidas: string;
  /** Lo que quedó sin restar de los cuatro años anteriores. */
  perdidasAnteriores: string;
  retencion: string;
}

/** Declaración conjunta de una persona sin cónyuge con sus hijos menores. */
export interface DatosConjunta {
  /** Si vive con el padre o la madre de alguno de esos hijos: pierde la rebaja. */
  conOtroProgenitor: boolean;
}

export interface DatosRenta {
  nacimiento: number;
  /** Solo los que dan derecho al mínimo: el motor comprueba la edad. */
  hijos: DatosHijo[];
  pagadores: DatosPagador[];
  ahorro?: DatosAhorro | null;
  ventas?: DatosVentas | null;
  /** Sin esto, la declaración es individual. */
  conjunta?: DatosConjunta | null;
}

export interface RetencionPagador {
  nombre: string;
  ingresos: string;
  retenido: string;
  /** Retenido entre ingresos: "15.32" es el 15,32 %. */
  porcentaje: string;
}

export interface MinimoPorHijo {
  nombre: string;
  detalle: string;
  estado: string;
  comunidad: string;
}

export interface AhorroHijos {
  /** Del mayor al menor, que es el orden que fija la ley. */
  hijos: MinimoPorHijo[];
  minimoEstado: string;
  minimoComunidad: string;
  /** Lo que bajan las dos partes del impuesto. */
  ahorroEstado: string;
  ahorroComunidad: string;
  /** Deducción por salario mínimo que ya no cabe, al ser menor el impuesto. */
  deduccionPerdida: string;
  /** Lo que baja el impuesto final: las dos partes menos la deducción perdida. */
  ahorro: string;
  fuentes: Fuente[];
}

export interface ObligacionDeclarar {
  obligado: boolean;
  /** Con un solo pagador y los mismos ingresos no habría que declarar. */
  soloPorVariosPagadores: boolean;
  motivo: string;
  fuente: Fuente;
}

export interface ResultadoRenta {
  ejercicio: number;
  haySimuladorOficial: boolean;
  comunidad: string;
  /** La revisión más antigua de las normas usadas: "2026-12-30". */
  valoresComprobados: string;
  ingresosIntegros: string;
  rendimientoPrevio: string;
  otrosGastos: string;
  reduccionTrabajo: string;
  /** Lo que baja la base por declarar juntos: del sueldo y, si sobra, del ahorro. */
  rebajaConjunta: string;
  /** Lo que tributa con la escala general: el sueldo. */
  baseLiquidable: string;
  /** Intereses, dividendos y ventas. `null` si no hay. */
  ahorro: {
    /** Lo ganado, antes de gastos. Las pérdidas solo restan de otras ventas. */
    integro: string;
    gastos: string;
    /** Lo que tributa con la escala del ahorro, ya restadas las pérdidas. */
    base: string;
    hayVentas: boolean;
    /** Lo perdido al vender este año, menos lo ganado. Cero si se ganó. */
    perdida: string;
    /** Pérdidas que no han cabido: de este año y de los anteriores. */
    pendienteDelAno: string;
    pendienteAnterior: string;
    impuesto: string;
    retenido: string;
    /** Retenido entre íntegro: "19.00" es el 19 %. */
    porcentajeRetenido: string;
    /** Impuesto menos retención. Positivo: retuvieron de menos. */
    diferencia: string;
  } | null;
  /** Sueldos, paro y ahorros, antes de descuentos. */
  totalCobrado: string;
  minimoEstatal: string;
  minimoAutonomico: string;
  /** Con la parte del ahorro incluida, igual que la autonómica. */
  cuotaEstatal: string;
  /** Antes de la deducción de la comunidad. */
  cuotaAutonomica: string;
  deduccionComunidad: string;
  /** Lo que recibe la comunidad: su cuota menos su deducción. */
  cuotaLiquidaAutonomica: string;
  deduccionSalarioMinimo: string;
  /** Impuesto del año, después de deducciones. */
  impuesto: string;
  pagosACuenta: string;
  /** Deducción por maternidad y guardería. `null` si no se pidió. */
  maternidad: { deduccion: string; guarderia: string; anticipado: string; ahorro: string } | null;
  /** Positivo: a pagar. Negativo: a devolver. */
  resultado: string;
  /** Hay un hijo en edad de dar maternidad y no se ha indicado. */
  puedeFaltarMaternidad: boolean;
  retenciones: RetencionPagador[];
  /** Impuesto entre ingresos, para compararlo con lo que retuvo cada uno. */
  porcentajeImpuesto: string;
  fuenteRetenciones: Fuente;
  fuenteRepartoIrpf: Fuente;
  obligacion: ObligacionDeclarar;
  /** `null` si no hay hijos. */
  ahorroHijos: AhorroHijos | null;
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

const ORDEN = ["primero", "segundo", "tercero"];

/** Lo que aporta cada hijo al mínimo, con los hijos ya ordenados por edad. */
function minimosPorHijo(hijos: DatosHijo[], ejercicio: number, v: MinimoHijos): D[] {
  return hijos.map((hijo, i) => {
    const porOrden = new D(v.porOrden[Math.min(i, 3)]!);
    const total = ejercicio - hijo.nacimiento < 3 ? porOrden.plus(v.menorDe3) : porOrden;
    // Se redondea cada hijo para que la suma cuadre con lo que se ve.
    return centimos(hijo.reparto === "mitad" ? total.div(2) : total);
  });
}

const porcentaje = (parte: D, total: D) =>
  total.isZero() ? "0.00" : texto(centimos(parte.div(total).times(100)));

interface Pagador {
  nombre: string;
  tipo: DatosPagador["tipo"];
  dinerario: D;
  especie: D;
  aCuenta: D;
  repercutido: D;
  seguridadSocial: D;
  retenido: D;
  ingresos: D;
}

function leerPagadores(datos: DatosPagador[]): Pagador[] {
  if (datos.length === 0) throw new RangeError("Falta el pagador");
  const cuantos = { empresa: 0, paro: 0 };
  for (const p of datos) cuantos[p.tipo]++;
  const visto = { empresa: 0, paro: 0 };
  return datos.map((p) => {
    visto[p.tipo]++;
    const base = p.tipo === "empresa" ? "Empresa" : "Paro";
    const nombre = cuantos[p.tipo] > 1 ? `${base} ${visto[p.tipo]}` : base;
    const dinerario = leerImporte("Retribución en dinero", p.dinerario);
    const especie = leerImporte("Retribución en especie", p.especie);
    const aCuenta = leerImporte("Ingreso a cuenta", p.ingresoACuenta);
    const repercutido = leerImporte("Ingreso a cuenta repercutido", p.ingresoACuentaRepercutido);
    const seguridadSocial = leerImporte("Seguridad Social", p.seguridadSocial);
    const retenido = leerImporte("IRPF retenido", p.retencion).plus(aCuenta);
    if (repercutido.gt(aCuenta)) {
      throw new RangeError("El ingreso a cuenta repercutido no puede superar al ingreso a cuenta");
    }
    const ingresos = dinerario.plus(especie).plus(aCuenta).minus(repercutido);
    // Con cotizaciones mayores que los ingresos el rendimiento sería negativo:
    // es un caso real pero raro, y aún no se calcula.
    if (seguridadSocial.gt(ingresos)) {
      throw new RangeError("La Seguridad Social no puede superar a los ingresos");
    }
    return {
      nombre, tipo: p.tipo, dinerario, especie, aCuenta, repercutido, seguridadSocial, retenido, ingresos,
    };
  });
}

const sumar = (pagadores: Pagador[], valor: (p: Pagador) => D) =>
  pagadores.reduce((total, p) => total.plus(valor(p)), cero);

function obligacionDeDeclarar(
  pagadores: Pagador[],
  ahorro: { rendimientos: D; fondos: D; otras: D; perdidas: D },
  v: ValoresEstado["obligacionDeclarar"],
): ObligacionDeclarar {
  const total = sumar(pagadores, (p) => p.ingresos);
  const mayor = pagadores.reduce((m, p) => D.max(m, p.ingresos), cero);
  const otros = total.minus(mayor);
  const varios = otros.gt(v.otrosPagadores);
  const limite = new D(varios ? v.limiteVariosPagadores : v.limiteGeneral);
  const porTrabajo = total.gt(limite);
  const conRetencion = ahorro.rendimientos.plus(ahorro.fondos);
  const superaAhorro = conRetencion.gt(v.ahorro);
  // Las pérdidas y las ganancias sin retención no están entre lo que la ley deja
  // sin declarar. Solo se libra quien ganó muy poco en total.
  const hayVentas = ahorro.otras.plus(ahorro.perdidas).gt(0);
  const muyPoco =
    total.plus(conRetencion).plus(ahorro.otras).lte(v.rentasMinimas) &&
    ahorro.perdidas.lt(v.perdidasMinimas);
  const porVentas = hayVentas && !muyPoco;
  const porAhorro = superaAhorro || porVentas;
  const obligado = porTrabajo || porAhorro;
  const nombreAhorro = ahorro.fondos.gt(0)
    ? ahorro.rendimientos.gt(0)
      ? "intereses, dividendos y fondos"
      : "fondos"
    : "intereses y dividendos";
  const delAhorro = `${
    conRetencion.isZero()
      ? ""
      : ` De ${nombreAhorro} ganaste ${e(conRetencion)}: ${superaAhorro ? "superas" : "no superas"} su límite, que es de ${e(new D(v.ahorro))}.`
  }${
    porVentas
      ? ` ${
          ahorro.otras.gt(0)
            ? "Vendiste acciones o criptomonedas con ganancias, que no llevan retención"
            : "Vendiste con pérdidas"
        }: eso obliga a declarar, aunque sea poco dinero.`
      : ""
  }`;
  const regla =
    pagadores.length === 1
      ? `Con un solo pagador, el límite es de ${e(limite)}.`
      : varios
        ? `El límite baja a ${e(limite)} porque, sin contar al pagador que más te dio, cobraste ${e(otros)}: más de ${e(new D(v.otrosPagadores))}.`
        : `Tienes varios pagadores, pero sin contar al que más te dio cobraste ${e(otros)}: no pasa de ${e(new D(v.otrosPagadores))}. Se mantiene el límite de ${e(limite)}.`;
  return {
    obligado,
    soloPorVariosPagadores: porTrabajo && !porAhorro && varios && total.lte(v.limiteGeneral),
    motivo: `${regla} Cobraste ${e(total)}: ${porTrabajo ? "lo superas" : "no lo superas"}.${delAhorro}`,
    fuente: v.fuente,
  };
}

/**
 * La renta de un año para una persona con uno o varios pagadores, con o sin
 * hijos, con sus intereses, dividendos y ventas, y sin otras rentas. La declaración
 * es individual, o conjunta con sus hijos menores si no tiene cónyuge.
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

  if (
    datos.conjunta &&
    !datos.hijos.some((h) => estado.ejercicio - h.nacimiento < estado.conjunta.hijosMenoresDe)
  ) {
    throw new RangeError("Para declarar con los hijos hace falta al menos uno menor de edad");
  }
  return calcular(datos, estado, comunidad);
}

function calcular(
  datos: DatosRenta,
  estado: ValoresEstado,
  comunidad: ValoresComunidad,
): ResultadoRenta {
  const edad = estado.ejercicio - datos.nacimiento;
  const hijos = [...datos.hijos].sort((a, b) => a.nacimiento - b.nacimiento);
  for (const { nacimiento } of hijos) {
    const edadHijo = estado.ejercicio - nacimiento;
    if (!Number.isInteger(edadHijo) || edadHijo < 0 || edadHijo >= estado.requisitosHijos.menorDe) {
      throw new RangeError(`Un hijo nacido en ${nacimiento} no da derecho al mínimo`);
    }
  }

  const pagadores = leerPagadores(datos.pagadores);
  const varios = pagadores.length > 1;
  const seguridadSocial = sumar(pagadores, (p) => p.seguridadSocial);

  const importeAhorro = (nombre: string, campo: keyof DatosAhorro) =>
    leerImporte(nombre, datos.ahorro?.[campo] ?? "0");
  const intereses = importeAhorro("Intereses", "intereses");
  const dividendos = importeAhorro("Dividendos", "dividendos");
  const gastosAhorro = importeAhorro("Gastos de administración y depósito", "gastos");
  const retenidoAhorro = importeAhorro("Retención de intereses y dividendos", "retencion");
  const integroAhorro = intereses.plus(dividendos);
  // Con más gastos que ingresos habría una pérdida para otros años: no se calcula.
  if (gastosAhorro.gt(integroAhorro)) {
    throw new RangeError("Los gastos no pueden superar a los intereses y dividendos");
  }
  const rendimientosAhorro = integroAhorro.minus(gastosAhorro);

  const importeVentas = (nombre: string, campo: keyof DatosVentas) =>
    leerImporte(nombre, datos.ventas?.[campo] ?? "0");
  const gananciasFondos = importeVentas("Ganancias con fondos", "gananciasFondos");
  const gananciasOtras = importeVentas("Ganancias con acciones y criptomonedas", "gananciasOtras");
  const perdidas = importeVentas("Pérdidas", "perdidas");
  const perdidasAnteriores = importeVentas("Pérdidas de otros años", "perdidasAnteriores");
  const retenidoVentas = importeVentas("Retención de las ventas", "retencion");
  const ganancias = gananciasFondos.plus(gananciasOtras);
  const hayVentas = ganancias.plus(perdidas).gt(0);
  const hayAhorro = integroAhorro.gt(0) || hayVentas;

  // Las pérdidas se restan primero de las ganancias. Si sobran, rebajan una parte
  // de los intereses y dividendos: ese tope es común a las de todos los años.
  const vp = estado.perdidas;
  const saldoVentas = ganancias.minus(perdidas);
  const ganadoEnVentas = D.max(cero, saldoVentas);
  const perdidoEnVentas = D.max(cero, saldoVentas.neg());
  const topePerdidas = centimos(rendimientosAhorro.times(vp.limite).div(100));
  const delAnoEnAhorro = D.min(perdidoEnVentas, topePerdidas);
  const anterioresEnVentas = D.min(perdidasAnteriores, ganadoEnVentas);
  const anterioresEnAhorro = D.min(
    perdidasAnteriores.minus(anterioresEnVentas),
    topePerdidas.minus(delAnoEnAhorro),
  );
  const pendienteDelAno = perdidoEnVentas.minus(delAnoEnAhorro);
  const pendienteAnterior = perdidasAnteriores.minus(anterioresEnVentas).minus(anterioresEnAhorro);
  const compensado = delAnoEnAhorro.plus(anterioresEnVentas).plus(anterioresEnAhorro);
  const antesDeCompensar = rendimientosAhorro.plus(ganadoEnVentas);
  const ahorroImponible = antesDeCompensar.minus(compensado);
  // Para perder las ayudas a sueldos bajos, el simulador resta enteras las pérdidas
  // del año y no cuenta las anteriores. Comprobado con Renta WEB Open de 2025 el
  // 31-12-2026.
  const ahorroComoOtrasRentas = D.max(cero, rendimientosAhorro.plus(saldoVentas));

  const pasos: Paso[] = [];
  const anotar = (
    paso: Omit<Paso, "importe" | "fuentes" | "exactitud"> & { importe: D; fuentes: Fuente[] },
  ) => pasos.push({ ...paso, importe: texto(paso.importe), exactitud: "exacto" });
  const ley = (articulo: string): Fuente => ({
    ...estado.escalaGeneral.fuente,
    norma: `Ley 35/2006, del IRPF, ${articulo}`,
  });

  // 1. Lo cobrado
  const ingresos = sumar(pagadores, (p) => p.ingresos);
  const hayEspecie = pagadores.some((p) => p.especie.gt(0) || p.aCuenta.gt(0));
  const desglose = (p: Pagador) =>
    p.especie.gt(0) || p.aCuenta.gt(0)
      ? `${e(p.dinerario)} en dinero + ${e(p.especie)} en especie + ${e(p.aCuenta)} que tu empresa adelantó a Hacienda por la especie − ${e(p.repercutido)} que te descontó = ${e(p.ingresos)}`
      : `${e(p.ingresos)}, todo en dinero`;
  anotar({
    id: "ingresos",
    nombre: "Ingresos del trabajo",
    queEs: "Todo lo que ganaste con tu trabajo en el año, antes de descuentos.",
    importe: ingresos,
    operacion: varios
      ? `${pagadores.map((p) => `${p.nombre}: ${desglose(p)}`).join(". ")}. Suma: ${e(ingresos)}`
      : pagadores.map(desglose).join(""),
    motivo: hayEspecie
      ? "Lo que se cobra en especie, como un seguro o un coche, también es sueldo y tributa."
      : varios
        ? "El IRPF es anual: suma todo lo que cobraste, venga de quien venga. El paro también cuenta."
        : "El IRPF parte del importe bruto, no de lo que llega a tu cuenta.",
    fuentes: [ley("arts. 17 y 43")],
  });

  // 2. Lo que se resta antes de aplicar la escala
  const previo = ingresos.minus(seguridadSocial);
  anotar({
    id: "seguridad-social",
    nombre: "Seguridad Social que pagaste",
    queEs: "Tus cotizaciones para pensiones, paro, bajas y formación.",
    importe: seguridadSocial,
    operacion: `${e(ingresos)} − ${e(seguridadSocial)} = ${e(previo)}`,
    motivo: "Lo que cotizas no tributa: se resta de los ingresos.",
    destino: "La pagas tú, descontada de lo que cobras, y la recibe la Seguridad Social.",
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
  const muchoAhorro = ahorroComoOtrasRentas.gt(vr.otrasRentas);
  const reduccionTeorica = muchoAhorro ? cero : reduccionPorTrabajo(previo, vr);
  const reduccion = D.min(neto, reduccionTeorica);
  const imponible = neto.minus(reduccion);
  anotar({
    id: "reduccion-trabajo",
    nombre: "Reducción por rendimientos del trabajo",
    queEs: "Una rebaja de los ingresos que tributan, pensada para sueldos bajos.",
    importe: reduccion,
    operacion: `${e(neto)} − ${e(reduccion)} = ${e(imponible)}`,
    motivo: previo.lt(vr.limite) && muchoAhorro
      ? `No se aplica: tus ahorros te dieron ${e(ahorroComoOtrasRentas)}, sin gastos ni las pérdidas de este año, y el máximo es ${e(new D(vr.otrasRentas))}.`
      : previo.lt(vr.limite)
      ? `Tus ingresos menos la Seguridad Social son ${e(previo)}, por debajo del límite de ${e(new D(vr.limite))}. Cuanto más bajos, mayor es la reducción.`
      : `No se aplica: tus ingresos menos la Seguridad Social son ${e(previo)}, y tendrían que ser menos de ${e(new D(vr.limite))}.`,
    fuentes: [vr.fuente],
  });

  if (integroAhorro.gt(0)) {
    anotar({
      id: "ahorro",
      nombre: "Intereses y dividendos",
      queEs: "Lo que ganaste con tus ahorros: intereses de cuentas y depósitos, y beneficios que reparten las empresas.",
      importe: rendimientosAhorro,
      operacion: `${e(intereses)} de intereses + ${e(dividendos)} de dividendos − ${e(gastosAhorro)} de gastos = ${e(rendimientosAhorro)}`,
      motivo: "No se suman a tu sueldo: tributan aparte, con una escala propia que empieza en el 19 %.",
      fuentes: [
        { ...estado.ahorro.fuentes[0]!, norma: "Ley 35/2006, del IRPF, arts. 25, 26 y 46" },
      ],
    });
  }

  if (hayVentas) {
    anotar({
      id: "ventas",
      nombre: saldoVentas.lt(0) ? "Pérdida con tus ventas" : "Ganancia con tus ventas",
      queEs: "Lo que ganaste o perdiste al vender: el precio de venta menos el de compra, con sus comisiones.",
      importe: saldoVentas.abs(),
      operacion: `${e(gananciasFondos)} con fondos + ${e(gananciasOtras)} con acciones y criptomonedas − ${e(perdidas)} de pérdidas = ${e(saldoVentas)}`,
      motivo: saldoVentas.lt(0)
        ? "Las pérdidas se restan enteras de las ganancias. Las tuyas son mayores, así que por tus ventas no pagas nada."
        : "Solo cuenta lo que vendiste: mientras no vendes, no pagas. Cambiar una criptomoneda por otra también es vender.",
      fuentes: [
        { ...estado.ahorro.fuentes[0]!, norma: "Ley 35/2006, del IRPF, arts. 33 a 37 y 46" },
      ],
    });
  }
  if (perdidoEnVentas.plus(perdidasAnteriores).gt(0)) {
    const partes = [
      ...(anterioresEnVentas.gt(0)
        ? [`${e(anterioresEnVentas)} de otros años, de tus ganancias de ${e(ganadoEnVentas)}`]
        : []),
      ...(delAnoEnAhorro.gt(0) ? [`${e(delAnoEnAhorro)} de este año, de tus intereses y dividendos`] : []),
      ...(anterioresEnAhorro.gt(0)
        ? [`${e(anterioresEnAhorro)} de otros años, de tus intereses y dividendos`]
        : []),
    ];
    const pendiente = pendienteDelAno.plus(pendienteAnterior);
    anotar({
      id: "perdidas",
      nombre: "Pérdidas que restas",
      queEs: "Las pérdidas al vender rebajan lo que tributan tus otros ahorros, con un tope.",
      importe: compensado,
      operacion:
        partes.length > 0
          ? `Se restan ${partes.join(" + ")}. ${e(antesDeCompensar)} − ${e(compensado)} = ${e(ahorroImponible)}`
          : `No hay ganancias, intereses ni dividendos de los que restarlas. Quedan ${e(pendiente)}`,
      motivo: `De las ganancias se restan sin límite. De los intereses y dividendos, solo hasta el ${vp.limite} %${
        rendimientosAhorro.gt(0) ? `, que en tu caso son ${e(topePerdidas)}` : ""
      }.${
        pendienteDelAno.gt(0)
          ? ` Te quedan ${e(pendienteDelAno)} de este año para restar en los ${vp.anos} siguientes.`
          : ""
      }${
        pendienteAnterior.gt(0)
          ? ` De otros años te quedan ${e(pendienteAnterior)}: valen hasta que pasen ${vp.anos} años desde cada pérdida.`
          : ""
      }`,
      fuentes: [vp.fuente],
    });
  }

  // La rebaja por declarar juntos: primero del sueldo y, si sobra, del ahorro.
  const vc = estado.conjunta;
  const rebajaTeorica =
    datos.conjunta && !datos.conjunta.conOtroProgenitor ? new D(vc.conHijos) : cero;
  const rebajaSueldo = D.min(imponible, rebajaTeorica);
  const rebajaAhorro = D.min(ahorroImponible, rebajaTeorica.minus(rebajaSueldo));
  const rebajaConjunta = rebajaSueldo.plus(rebajaAhorro);
  const base = imponible.minus(rebajaSueldo);
  const baseAhorro = ahorroImponible.minus(rebajaAhorro);
  if (datos.conjunta) {
    anotar({
      id: "rebaja-conjunta",
      nombre: "Rebaja por declarar con tus hijos",
      queEs: "Una cantidad que no tributa cuando una persona sin cónyuge declara junto a sus hijos menores.",
      importe: rebajaConjunta,
      operacion: `${e(imponible)} − ${e(rebajaSueldo)} = ${e(base)}${
        rebajaAhorro.gt(0)
          ? `. El resto, de tus ahorros: ${e(ahorroImponible)} − ${e(rebajaAhorro)} = ${e(baseAhorro)}`
          : ""
      }`,
      motivo: datos.conjunta.conOtroProgenitor
        ? "No se aplica: la ley la quita si vives con el padre o la madre de alguno de tus hijos."
        : rebajaConjunta.lt(rebajaTeorica)
          ? `Son ${e(rebajaTeorica)}, pero no puede restar más de lo que tributa.`
          : "Es una cantidad fija. No depende de cuántos hijos tengas ni de lo que ganes.",
      fuentes: [vc.fuente],
    });
  }

  // 3. Las dos cuotas
  const cuota = (
    destino: "estado" | "comunidad",
    escala: Escala,
    minimos: MinimoContribuyente,
    minimosHijos: MinimoHijos,
  ) => {
    const personal = minimoPorEdad(edad, minimos);
    const porHijo = minimosPorHijo(hijos, estado.ejercicio, minimosHijos);
    const deHijos = porHijo.reduce((a, b) => a.plus(b), cero);
    const minimo = personal.plus(deHijos);
    const sobreBase = aplicarEscala(base, escala);
    const sobreMinimo = aplicarEscala(D.min(base, minimo), escala);
    const importe = sobreBase.minus(sobreMinimo);
    const nombre = destino === "estado" ? "el Estado" : comunidad.enFrase;
    anotar({
      id: `cuota-${destino}`,
      nombre: `Impuesto para ${nombre}`,
      queEs:
        "Tu IRPF se calcula dos veces, con dos escalas: una es del Estado y otra de tu comunidad. Esta es una de las dos partes.",
      importe,
      operacion: `Escala sobre ${e(base)}: ${e(sobreBase)}. ${hijos.length > 0 ? `Escala sobre tu mínimo personal y familiar, ${e(personal)} por ti + ${e(deHijos)} por tus hijos = ${e(minimo)}` : `Escala sobre tu mínimo personal de ${e(minimo)}`}: ${e(sobreMinimo)}. Diferencia: ${e(importe)}`,
      motivo:
        minimo.gt(base)
          ? "El mínimo no se resta de tus ingresos: se calcula cuánto impuesto le tocaría y eso es lo que te ahorras. El tuyo es mayor que lo que tributa, así que esta parte es cero."
          : "El mínimo no se resta de tus ingresos: se calcula cuánto impuesto le tocaría y eso es lo que te ahorras.",
      destino: `Lo pagas tú y lo recibe ${nombre}.`,
      fuentes: [
        escala.fuente,
        minimos.fuente,
        ...(hijos.length > 0 ? [minimosHijos.fuente] : []),
      ],
    });
    // El mínimo que no cabe en el sueldo se aprovecha en el ahorro.
    const minimoAhorro = D.min(baseAhorro, D.max(cero, minimo.minus(base)));
    const ahorroSobreBase = aplicarEscala(baseAhorro, estado.ahorro);
    const ahorroSobreMinimo = aplicarEscala(minimoAhorro, estado.ahorro);
    const delAhorro = ahorroSobreBase.minus(ahorroSobreMinimo);
    return {
      minimo, general: importe, porHijo, deHijos,
      minimoAhorro, ahorroSobreBase, ahorroSobreMinimo, delAhorro,
      importe: importe.plus(delAhorro),
    };
  };
  const cuotaEstado = cuota(
    "estado",
    estado.escalaGeneral,
    estado.minimoContribuyente,
    estado.minimoHijos,
  );
  const cuotaComunidad = cuota(
    "comunidad",
    comunidad.escalaGeneral,
    comunidad.minimoContribuyente,
    comunidad.minimoHijos,
  );
  const impuestoAhorro = cuotaEstado.delAhorro.plus(cuotaComunidad.delAhorro);
  if (hayAhorro) {
    const cuentaDe = (nombre: string, c: typeof cuotaEstado) =>
      `Para ${nombre}: escala sobre ${e(baseAhorro)} = ${e(c.ahorroSobreBase)}${
        c.minimoAhorro.gt(0)
          ? `; menos escala sobre los ${e(c.minimoAhorro)} de mínimo que te sobran, ${e(c.ahorroSobreMinimo)} = ${e(c.delAhorro)}`
          : ""
      }`;
    const sobraMinimo = cuotaEstado.minimoAhorro.gt(0) || cuotaComunidad.minimoAhorro.gt(0);
    anotar({
      id: "cuota-ahorro",
      nombre: "Impuesto por tus ahorros",
      queEs: "Lo que pagan tus ahorros. Usa una escala propia, igual en todas las comunidades: del 19 % al 30 %.",
      importe: impuestoAhorro,
      operacion: `${cuentaDe("el Estado", cuotaEstado)}. ${cuentaDe(comunidad.enFrase, cuotaComunidad)}. Suma: ${e(impuestoAhorro)}`,
      motivo: baseAhorro.isZero()
        ? "No pagas nada: tus ahorros no dejaron ganancias que tributen."
        : sobraMinimo
        ? "Una parte de tu mínimo personal y familiar no cabía en el sueldo: la aprovechas aquí y pagas menos."
        : "Tu mínimo personal y familiar ya se usó entero con el sueldo, así que aquí no rebaja nada.",
      destino: `Lo pagas tú. El Estado recibe ${e(cuotaEstado.delAhorro)} y ${comunidad.enFrase}, ${e(cuotaComunidad.delAhorro)}.`,
      fuentes: estado.ahorro.fuentes,
    });
  }
  const obligacion = obligacionDeDeclarar(
    pagadores,
    { rendimientos: integroAhorro, fondos: gananciasFondos, otras: gananciasOtras, perdidas },
    estado.obligacionDeclarar,
  );
  let deduccionComunidad = cero;
  if (comunidad.deduccionVariosPagadores && varios) {
    const exceso = cuotaComunidad.importe.minus(cuotaEstado.importe);
    if (obligacion.soloPorVariosPagadores) deduccionComunidad = D.max(cero, exceso);
    const limites = `${e(new D(estado.obligacionDeclarar.limiteVariosPagadores))} y ${e(new D(estado.obligacionDeclarar.limiteGeneral))}`;
    anotar({
      id: "deduccion-comunidad",
      nombre: "Deducción por tener varios pagadores",
      queEs: `Una rebaja de ${comunidad.enFrase} para quien solo tiene que declarar porque tuvo varios pagadores.`,
      importe: deduccionComunidad,
      operacion: `${e(cuotaComunidad.importe)} de la comunidad − ${e(cuotaEstado.importe)} del Estado = ${e(exceso)}`,
      motivo: !obligacion.soloPorVariosPagadores
        ? `No se aplica: es para quien cobró entre ${limites}, con más de ${e(new D(estado.obligacionDeclarar.otrosPagadores))} de los pagadores más pequeños.`
        : exceso.gt(0)
          ? `Con un solo pagador no tendrías que declarar. Por eso ${comunidad.enFrase} te descuenta lo que su parte pasa de la del Estado. Al hacer la declaración, comprueba que aparece: el simulador oficial de 2025 no la aplica sola.`
          : "No te rebaja nada: la parte de la comunidad no es mayor que la del Estado.",
      fuentes: [comunidad.deduccionVariosPagadores.fuente],
    });
  }
  const liquidaComunidad = cuotaComunidad.importe.minus(deduccionComunidad);
  const sumaGeneral = cuotaEstado.general.plus(cuotaComunidad.general);
  const sumaLiquida = sumaGeneral.plus(impuestoAhorro).minus(deduccionComunidad);

  // 4. La deducción ligada al salario mínimo
  const vd = estado.deduccionSalarioMinimo;
  const empresas = pagadores.filter((p) => p.tipo === "empresa");
  const sueldo = sumar(empresas, (p) => p.ingresos);
  // La ley no dice cómo medir las otras rentas ni repartir la cuota. Se sigue al
  // simulador: importes netos, con los otros gastos repartidos en proporción.
  // Comprobado con Renta WEB Open de 2025 el 30-12-2026.
  const netoDe = (previoParcial: D) =>
    previo.isZero() ? cero : previoParcial.minus(otrosGastos.times(previoParcial).div(previo));
  const previoSueldo = sueldo.minus(sumar(empresas, (p) => p.seguridadSocial));
  const otrasRentas = centimos(netoDe(previo.minus(previoSueldo)).plus(ahorroComoOtrasRentas));
  const excesoOtras = otrasRentas.gt(vd.otrasRentas);
  const deduccionTeorica =
    sueldo.isZero() || excesoOtras ? cero : deduccionPorSalarioMinimo(sueldo, vd);
  // El reparto se hace sobre la base de antes de la rebaja por declarar juntos.
  const cuotaDelSueldo = imponible.isZero()
    ? cero
    : centimos(sumaGeneral.times(D.min(1, netoDe(previoSueldo).div(imponible))));
  const deduccion = D.min(cuotaDelSueldo, deduccionTeorica, sumaLiquida);
  const impuesto = sumaLiquida.minus(deduccion);
  anotar({
    id: "deduccion-salario-minimo",
    nombre: "Deducción ligada al salario mínimo",
    queEs: "Una rebaja directa del impuesto para quien gana el salario mínimo o poco más.",
    importe: deduccion,
    operacion: `${e(sumaLiquida)} − ${e(deduccion)} = ${e(impuesto)}`,
    motivo: sueldo.isZero()
      ? "No se aplica: es solo para sueldos, y el paro no cuenta como sueldo."
      : sueldo.gte(vd.limite)
        ? `No se aplica: tu sueldo es de ${e(sueldo)}, y tendría que ser de menos de ${e(new D(vd.limite))}.`
        : excesoOtras
          ? `No se aplica: además del sueldo tuviste ${[...(empresas.length < pagadores.length ? ["paro"] : []), ...(ahorroComoOtrasRentas.gt(0) ? ["ahorros"] : [])].join(" y ")}. Sin gastos son ${e(otrasRentas)}, y el máximo es ${e(new D(vd.otrasRentas))}.`
          : deduccionTeorica.gt(cuotaDelSueldo)
            ? `Te corresponderían ${e(deduccionTeorica)}, pero no puede superar al impuesto de tu sueldo, que es de ${e(cuotaDelSueldo)}.`
            : `Tu sueldo es de ${e(sueldo)}, por debajo del límite de ${e(new D(vd.limite))}. Se resta del total, no de la parte del Estado o de la comunidad.`,
    fuentes: [vd.fuente],
  });

  // 5. Lo ya pagado
  const pagado = sumar(pagadores, (p) => p.retenido).plus(retenidoAhorro).plus(retenidoVentas);
  const conMaternidad = hijos.flatMap((h) =>
    h.maternidad
      ? [
          {
            nombre: `Nacido en ${h.nacimiento}`,
            anticipado: leerImporte("Maternidad cobrada por adelantado", h.maternidad.anticipado),
            ...maternidadPorHijo(h.nacimiento, h.maternidad, estado.ejercicio, estado.maternidad),
          },
        ]
      : [],
  );
  const totalDe = (campo: "deduccion" | "guarderia" | "anticipado") =>
    conMaternidad.reduce((total, h) => total.plus(h[campo]), cero);
  const maternidad = {
    deduccion: totalDe("deduccion"),
    guarderia: totalDe("guarderia"),
    anticipado: totalDe("anticipado"),
  };
  const ahorroMaternidad = maternidad.deduccion.plus(maternidad.guarderia).minus(maternidad.anticipado);
  if (conMaternidad.length > 0) {
    const cuentas = conMaternidad.map((h) => `${h.nombre}: ${h.operacion}`).join(". ");
    anotar({
      id: "maternidad",
      nombre: ahorroMaternidad.lt(0) ? "Maternidad cobrada de más" : "Deducción por maternidad",
      queEs: "Una ayuda del Estado a madres que trabajan, o cobraban el paro, con hijos menores de 3 años.",
      importe: ahorroMaternidad.abs(),
      operacion: maternidad.anticipado.gt(0)
        ? `${cuentas}. Menos ${e(maternidad.anticipado)} que ya cobraste = ${e(ahorroMaternidad)}`
        : cuentas,
      motivo: ahorroMaternidad.lt(0)
        ? "Te adelantaron más de lo que te correspondía. La diferencia se devuelve en la declaración."
        : "Son 100 € al mes. Cuenta el mes del nacimiento y no cuenta el mes en que cumple 3 años. Se resta al final: te la pagan aunque tu impuesto sea cero.",
      fuentes: estado.maternidad.fuentes,
    });
  }
  const resultado = impuesto.minus(pagado).minus(ahorroMaternidad);
  anotar({
    id: "resultado",
    nombre: resultado.gt(0) ? "A pagar" : resultado.lt(0) ? "A devolver" : "Ni a pagar ni a devolver",
    queEs: "La diferencia entre el impuesto del año y lo que ya pagaste por adelantado.",
    importe: resultado.abs(),
    operacion: `${e(impuesto)} de impuesto − ${e(pagado)} ya pagados${
      ahorroMaternidad.isZero()
        ? ""
        : ahorroMaternidad.gt(0)
          ? ` − ${e(ahorroMaternidad)} por maternidad`
          : ` + ${e(ahorroMaternidad.abs())} de maternidad que devuelves`
    }`,
    motivo: !ahorroMaternidad.isZero()
      ? "Se comparan tu impuesto y lo que te retuvieron, y se suma la maternidad."
      : resultado.gt(0)
      ? "Durante el año te retuvieron menos de lo que te correspondía."
      : resultado.lt(0)
        ? "Durante el año te retuvieron más de lo que te correspondía."
        : "Te retuvieron justo lo que te correspondía.",
    fuentes: [ley("art. 79")],
  });

  let ahorroHijos: AhorroHijos | null = null;
  if (hijos.length > 0) {
    // En conjunta se mantiene la rebaja: aquí solo se mide el mínimo por hijos.
    const sin = calcular({ ...datos, hijos: [] }, estado, comunidad);
    ahorroHijos = {
      hijos: hijos.map((hijo, i) => ({
        nombre: `Nacido en ${hijo.nacimiento}`,
        detalle: [
          ORDEN[i] ?? "cuarto o siguiente",
          ...(estado.ejercicio - hijo.nacimiento < 3 ? ["menor de 3 años"] : []),
          hijo.reparto === "mitad" ? "a medias" : "entero",
        ].join(", "),
        estado: texto(cuotaEstado.porHijo[i]!),
        comunidad: texto(cuotaComunidad.porHijo[i]!),
      })),
      minimoEstado: texto(cuotaEstado.deHijos),
      minimoComunidad: texto(cuotaComunidad.deHijos),
      ahorroEstado: texto(new D(sin.cuotaEstatal).minus(cuotaEstado.importe)),
      ahorroComunidad: texto(new D(sin.cuotaLiquidaAutonomica).minus(liquidaComunidad)),
      deduccionPerdida: texto(new D(sin.deduccionSalarioMinimo).minus(deduccion)),
      ahorro: texto(new D(sin.impuesto).minus(impuesto)),
      fuentes: [
        estado.minimoHijos.fuente,
        comunidad.minimoHijos.fuente,
        estado.requisitosHijos.fuente,
      ],
    };
  }

  const ganadoAhorro = integroAhorro.plus(ganadoEnVentas);
  const retenidoTotalAhorro = retenidoAhorro.plus(retenidoVentas);
  return {
    ejercicio: estado.ejercicio,
    haySimuladorOficial: estado.haySimuladorOficial,
    comunidad: comunidad.nombre,
    valoresComprobados: pasos.flatMap((p) => p.fuentes.map((f) => f.comprobado)).sort()[0]!,
    ingresosIntegros: texto(ingresos),
    rendimientoPrevio: texto(previo),
    otrosGastos: texto(otrosGastos),
    reduccionTrabajo: texto(reduccion),
    rebajaConjunta: texto(rebajaConjunta),
    baseLiquidable: texto(base),
    ahorro: hayAhorro
      ? {
          integro: texto(ganadoAhorro),
          gastos: texto(gastosAhorro),
          base: texto(baseAhorro),
          impuesto: texto(impuestoAhorro),
          hayVentas,
          perdida: texto(perdidoEnVentas),
          pendienteDelAno: texto(pendienteDelAno),
          pendienteAnterior: texto(pendienteAnterior),
          retenido: texto(retenidoTotalAhorro),
          porcentajeRetenido: porcentaje(retenidoTotalAhorro, ganadoAhorro),
          diferencia: texto(impuestoAhorro.minus(retenidoTotalAhorro)),
        }
      : null,
    totalCobrado: texto(ingresos.plus(ganadoAhorro)),
    minimoEstatal: texto(cuotaEstado.minimo),
    minimoAutonomico: texto(cuotaComunidad.minimo),
    cuotaEstatal: texto(cuotaEstado.importe),
    cuotaAutonomica: texto(cuotaComunidad.importe),
    deduccionComunidad: texto(deduccionComunidad),
    cuotaLiquidaAutonomica: texto(liquidaComunidad),
    deduccionSalarioMinimo: texto(deduccion),
    impuesto: texto(impuesto),
    pagosACuenta: texto(pagado),
    maternidad:
      conMaternidad.length > 0
        ? {
            deduccion: texto(maternidad.deduccion),
            guarderia: texto(maternidad.guarderia),
            anticipado: texto(maternidad.anticipado),
            ahorro: texto(ahorroMaternidad),
          }
        : null,
    resultado: texto(resultado),
    puedeFaltarMaternidad: hijos.some(
      (h) => !h.maternidad && estado.ejercicio - h.nacimiento <= estado.maternidad.menorDe,
    ),
    retenciones: pagadores.map((p) => ({
      nombre: p.nombre,
      ingresos: texto(p.ingresos),
      retenido: texto(p.retenido),
      porcentaje: porcentaje(p.retenido, p.ingresos),
    })),
    porcentajeImpuesto: porcentaje(impuesto, ingresos.plus(ganadoAhorro)),
    fuenteRetenciones: estado.retenciones.fuente,
    fuenteRepartoIrpf: estado.repartoIrpf.fuente,
    obligacion,
    ahorroHijos,
    pasos,
  };
}
