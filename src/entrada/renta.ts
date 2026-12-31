import type { DatosAlquiler } from "@/motor/alquiler";
import { mesesDeMaternidad, type DatosMaternidad } from "@/motor/maternidad";
import type { ValoresEstado } from "@/valores/tipos";
import type { DatosAhorro, DatosHijo, DatosPagador, DatosRenta, DatosVentas } from "@/motor/renta";

export type TipoPagador = DatosPagador["tipo"];

/** Lo que la persona escribe, tal cual. */
export interface PagadorEscrito {
  /** Identifica al pagador en la pantalla aunque se quite otro. */
  clave: number;
  tipo: TipoPagador;
  dinerario: string;
  seguridadSocial: string;
  retencion: string;
  especie: string;
  ingresoACuenta: string;
  ingresoACuentaRepercutido: string;
}

export interface MaternidadEscrita {
  /** La persona dice que cumple las condiciones. */
  aplica: boolean;
  /** Meses como "1" a "12"; vacío hasta que se elige. */
  mesNacimiento: string;
  /** Vacío si ya tenía derecho al nacer o antes de este año. */
  altaPosterior: string;
  anticipado: string;
  mesesGuarderia: string;
  gastoGuarderia: string;
}

export interface HijoEscrito {
  clave: number;
  nacimiento: string;
  reparto: DatosHijo["reparto"];
  maternidad: MaternidadEscrita;
}

export const MATERNIDAD_VACIA: MaternidadEscrita = {
  aplica: false,
  mesNacimiento: "",
  altaPosterior: "",
  anticipado: "",
  mesesGuarderia: "",
  gastoGuarderia: "",
};

/** Todo vacío si la persona no tuvo intereses ni dividendos. */
export type AhorroEscrito = DatosAhorro;

/** Todo vacío si la persona no vendió nada. */
export type VentasEscritas = DatosVentas;

/** Vacío si la persona no vive de alquiler. */
export type AlquilerEscrito = DatosAlquiler;

export interface Formulario {
  /** Identificador de la comunidad; vacío hasta que se elige. */
  comunidad: string;
  nacimiento: string;
  hijos: HijoEscrito[];
  pagadores: PagadorEscrito[];
  ahorro: AhorroEscrito;
  ventas: VentasEscritas;
  alquiler: AlquilerEscrito;
  /** Lo marcado de `SITUACIONES`: solo sirve para avisar. */
  situaciones: string[];
}

export type Importe = Exclude<keyof PagadorEscrito, "clave" | "tipo">;

/** Errores por identificador de campo: "comunidad", "nacimiento", `idCampo`, `idHijo`, `idAhorro`, `idVentas` o `idAlquiler`. */
export type Errores = Record<string, string>;

export const idCampo = (clave: number, campo: Importe) => `pagador-${clave}-${campo}`;

export const idHijo = (clave: number) => `hijo-${clave}-nacimiento`;

export const idMaternidad = (clave: number, campo: keyof MaternidadEscrita) =>
  `hijo-${clave}-${campo}`;

/** Si por el año de nacimiento puede haber deducción por maternidad. */
export function edadDeMaternidad(nacimiento: string, ejercicio: number, menorDe: number): boolean {
  const escrito = nacimiento.trim();
  const edad = ejercicio - Number(escrito);
  return /^\d{4}$/.test(escrito) && edad >= 0 && edad <= menorDe;
}

export const idAhorro = (campo: keyof AhorroEscrito) => `ahorro-${campo}`;

export const AHORRO_VACIO: AhorroEscrito = { intereses: "", dividendos: "", gastos: "", retencion: "" };

export const idVentas = (campo: keyof VentasEscritas) => `ventas-${campo}`;

export const VENTAS_VACIAS: VentasEscritas = {
  gananciasFondos: "",
  gananciasOtras: "",
  perdidas: "",
  perdidasAnteriores: "",
  retencion: "",
};

export const idAlquiler = { anual: "alquiler-anual", desdeVigor: "alquiler-desde" };

export const ALQUILER_VACIO: AlquilerEscrito = { anual: "", desdeVigor: "", otraVivienda: false };

export const pagadorVacio = (clave: number, tipo: TipoPagador = "empresa"): PagadorEscrito => ({
  clave,
  tipo,
  dinerario: "",
  seguridadSocial: "",
  retencion: "",
  especie: "",
  ingresoACuenta: "",
  ingresoACuentaRepercutido: "",
});

export const FORMULARIO_VACIO: Formulario = {
  comunidad: "",
  nacimiento: "",
  hijos: [],
  pagadores: [pagadorVacio(0)],
  ahorro: AHORRO_VACIO,
  ventas: VENTAS_VACIAS,
  alquiler: ALQUILER_VACIO,
  situaciones: [],
};

/**
 * Lee un importe escrito a la española y lo pasa a la forma del motor:
 * "30.000,50", "30000,5", "30000.50" y "30.000 €" valen. Con un solo punto y
 * tres cifras detrás, el punto separa miles. Devuelve `null` si no se entiende.
 */
export function leerImporteEscrito(escrito: string): string | null {
  const limpio = escrito.replace(/[\s€]/g, "");
  let normal: string;
  if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(limpio)) {
    normal = limpio.replace(/\./g, "").replace(",", ".");
  } else if (/^\d+([.,]\d{1,2})?$/.test(limpio)) {
    normal = limpio.replace(",", ".");
  } else {
    return null;
  }
  return normal.split(".")[0]!.length > 9 ? null : normal;
}

const centimos = (importe: string) => Math.round(Number(importe) * 100);

function leerPagador(p: PagadorEscrito, errores: Errores): DatosPagador {
  const propios: Partial<Record<Importe, string>> = {};
  const importe = (campo: Importe, opcional = false): string => {
    const escrito = p[campo].trim();
    if (escrito === "" && opcional) return "0";
    const leido = leerImporteEscrito(escrito);
    if (leido === null) {
      propios[campo] =
        escrito === ""
          ? "Falta este importe. Si no hay, escribe 0."
          : "No entiendo este importe. Escríbelo así: 1.234,56.";
    }
    return leido ?? "0";
  };
  // El SEPE no paga en especie: lo que quedara escrito de antes no cuenta.
  const especie = (campo: Importe) => (p.tipo === "empresa" ? importe(campo, true) : "0");

  const datos: DatosPagador = {
    tipo: p.tipo,
    dinerario: importe("dinerario"),
    seguridadSocial: importe("seguridadSocial"),
    retencion: importe("retencion"),
    especie: especie("especie"),
    ingresoACuenta: especie("ingresoACuenta"),
    ingresoACuentaRepercutido: especie("ingresoACuentaRepercutido"),
  };

  if (Object.keys(propios).length === 0) {
    const dinerario = centimos(datos.dinerario);
    const bruto = dinerario + centimos(datos.especie);
    const aCuenta = centimos(datos.ingresoACuenta);
    const repercutido = centimos(datos.ingresoACuentaRepercutido);
    if (bruto === 0) {
      propios.dinerario = "Escribe lo que cobraste en el año.";
    } else if (centimos(datos.seguridadSocial) > bruto + aCuenta - repercutido) {
      propios.seguridadSocial = "No puede ser mayor que lo que cobraste. Revisa los dos importes.";
    }
    if (centimos(datos.retencion) > dinerario) {
      propios.retencion = "No puede ser mayor que lo que cobraste en dinero.";
    }
    if (repercutido > aCuenta) {
      propios.ingresoACuentaRepercutido = "No puede ser mayor que el ingreso a cuenta efectuado.";
    }
  }
  for (const [campo, mensaje] of Object.entries(propios)) {
    errores[idCampo(p.clave, campo as Importe)] = mensaje;
  }
  return datos;
}

const NO_ENTIENDO = "No entiendo este importe. Escríbelo así: 1.234,56.";

function leerMaternidad(
  h: HijoEscrito,
  { ejercicio, maternidad: v }: ReglasHijos,
  errores: Errores,
): DatosMaternidad | null {
  const m = h.maternidad;
  if (!m.aplica || !edadDeMaternidad(h.nacimiento, ejercicio, v.menorDe)) return null;
  const error = (campo: keyof MaternidadEscrita, mensaje: string) => {
    errores[idMaternidad(h.clave, campo)] = mensaje;
  };
  const nacimiento = Number(h.nacimiento);
  const mesNacimiento = Number(m.mesNacimiento);
  const altaPosterior = m.altaPosterior === "" ? null : Number(m.altaPosterior);
  if (mesNacimiento === 0) {
    error("mesNacimiento", "Elige el mes en que nació.");
  } else if (altaPosterior !== null && nacimiento === ejercicio && altaPosterior < mesNacimiento) {
    error("altaPosterior", "No puede ser antes de que naciera.");
  }

  const anticipado = m.anticipado.trim() === "" ? "0" : leerImporteEscrito(m.anticipado);
  const maximo = 12 * Number(v.porMes) + Number(v.altaPosterior);
  if (anticipado === null) error("anticipado", NO_ENTIENDO);
  else if (Number(anticipado) > maximo) {
    error("anticipado", `No puede pasar de ${maximo} € por hijo. Escribe solo lo de este hijo.`);
  }

  let guarderia: DatosMaternidad["guarderia"] = null;
  const escritoMeses = m.mesesGuarderia.trim();
  if (escritoMeses !== "" || m.gastoGuarderia.trim() !== "") {
    const meses = Number(escritoMeses);
    const gasto = leerImporteEscrito(m.gastoGuarderia);
    if (!/^\d{1,2}$/.test(escritoMeses)) {
      error("mesesGuarderia", "Escribe cuántos meses enteros, de 0 a 12.");
    } else if (mesNacimiento > 0) {
      const caben = mesesDeMaternidad(nacimiento, { mesNacimiento, altaPosterior }, ejercicio, v).guarderia;
      if (meses > caben) {
        error("mesesGuarderia", `Como mucho pueden contar ${caben}: solo valen los meses con derecho.`);
      }
    }
    if (gasto === null) {
      error("gastoGuarderia", m.gastoGuarderia.trim() === "" ? "Falta este importe." : NO_ENTIENDO);
    } else {
      guarderia = { meses, gasto };
    }
  }
  return { mesNacimiento, altaPosterior, anticipado: anticipado ?? "0", guarderia };
}

/** Lo que hace falta de los valores del año para leer a los hijos. */
export type ReglasHijos = Pick<ValoresEstado, "ejercicio" | "requisitosHijos" | "maternidad">;

function leerHijo(h: HijoEscrito, reglas: ReglasHijos, errores: Errores): DatosHijo {
  const { ejercicio, requisitosHijos: { menorDe } } = reglas;
  const escrito = h.nacimiento.trim();
  const edad = ejercicio - Number(escrito);
  if (escrito === "") {
    errores[idHijo(h.clave)] = "Escribe su año de nacimiento, o quítalo.";
  } else if (!/^\d{4}$/.test(escrito) || edad < 0) {
    errores[idHijo(h.clave)] = `Escribe un año de cuatro cifras, hasta ${ejercicio}.`;
  } else if (edad >= menorDe) {
    errores[idHijo(h.clave)] =
      `Con ${menorDe} años o más ya no da derecho, salvo por discapacidad, que aún no calculamos. Quítalo.`;
  }
  const maternidad = leerMaternidad(h, reglas, errores);
  return { nacimiento: Number(escrito), reparto: h.reparto, ...(maternidad && { maternidad }) };
}

function leerAhorro(a: AhorroEscrito, errores: Errores): DatosAhorro | null {
  const campos = ["intereses", "dividendos", "gastos", "retencion"] as const;
  if (campos.every((c) => a[c].trim() === "")) return null;
  const propios: Partial<Record<keyof AhorroEscrito, string>> = {};
  const importe = (campo: keyof AhorroEscrito): string => {
    const escrito = a[campo].trim();
    if (escrito === "" && campo !== "retencion") return "0";
    const leido = leerImporteEscrito(escrito);
    if (leido === null) {
      propios[campo] = escrito === "" ? "Falta este importe. Si no te retuvieron, escribe 0." : NO_ENTIENDO;
    }
    return leido ?? "0";
  };
  const datos: DatosAhorro = {
    intereses: importe("intereses"),
    dividendos: importe("dividendos"),
    gastos: importe("gastos"),
    retencion: importe("retencion"),
  };
  if (Object.keys(propios).length === 0) {
    const total = centimos(datos.intereses) + centimos(datos.dividendos);
    if (total === 0 && centimos(datos.gastos) + centimos(datos.retencion) > 0) {
      propios.intereses = "Escribe los intereses o los dividendos, o borra los otros importes.";
    } else if (centimos(datos.gastos) > total) {
      propios.gastos = "Aún no calculamos el caso de tener más gastos que intereses y dividendos.";
    } else if (centimos(datos.retencion) > total) {
      propios.retencion = "No puede ser mayor que los intereses y dividendos.";
    }
  }
  // En el orden de la pantalla: el primer error recibe el foco.
  for (const campo of campos) if (propios[campo]) errores[idAhorro(campo)] = propios[campo];
  return centimos(datos.intereses) + centimos(datos.dividendos) === 0 ? null : datos;
}

function leerVentas(v: VentasEscritas, errores: Errores): DatosVentas | null {
  const campos = ["gananciasFondos", "gananciasOtras", "perdidas", "perdidasAnteriores", "retencion"] as const;
  const datos: DatosVentas = {
    gananciasFondos: "0", gananciasOtras: "0", perdidas: "0", perdidasAnteriores: "0", retencion: "0",
  };
  let bien = true;
  for (const campo of campos) {
    const escrito = v[campo].trim();
    if (escrito === "") continue;
    const leido = leerImporteEscrito(escrito);
    if (leido !== null) datos[campo] = leido;
    else {
      bien = false;
      errores[idVentas(campo)] = escrito.startsWith("-") || escrito.startsWith("−")
        ? "Escríbelo sin el signo menos."
        : NO_ENTIENDO;
    }
  }
  const fondos = centimos(datos.gananciasFondos);
  if (bien && fondos > 0 && v.retencion.trim() === "") {
    errores[idVentas("retencion")] = "Falta este importe. Si no te retuvieron, escribe 0.";
  } else if (bien && centimos(datos.retencion) > fondos) {
    errores[idVentas("retencion")] = "No puede ser mayor que lo que ganaste con los fondos.";
  }
  return campos.every((c) => centimos(datos[c]) === 0) ? null : datos;
}

function leerAlquiler(a: AlquilerEscrito, errores: Errores): DatosAlquiler | null {
  if (a.anual.trim() === "" && a.desdeVigor.trim() === "") return null;
  const importe = (campo: "anual" | "desdeVigor") => {
    const leido = leerImporteEscrito(a[campo]);
    if (leido === null) {
      errores[idAlquiler[campo]] =
        a[campo].trim() === ""
          ? "Falta este importe. Si no hay, escribe 0."
          : "No entiendo este importe. Escríbelo así: 1.234,56.";
    }
    return leido;
  };
  const anual = importe("anual");
  const desdeVigor = importe("desdeVigor");
  if (anual === null || desdeVigor === null) return null;
  if (centimos(desdeVigor) > centimos(anual)) {
    errores[idAlquiler.desdeVigor] = "No puede ser mayor que lo que pagaste en todo el año.";
  }
  return Number(anual) === 0 ? null : { anual, desdeVigor, otraVivienda: a.otraVivienda };
}

/** Comprueba el formulario. Devuelve los datos listos para el motor o los errores. */
export function leerFormulario(
  f: Omit<Formulario, "situaciones">,
  reglas: ReglasHijos,
): { comunidad: string; datos: DatosRenta; alquiler: DatosAlquiler | null } | { errores: Errores } {
  const { ejercicio } = reglas;
  const errores: Errores = {};
  if (f.comunidad === "") errores.comunidad = "Elige tu comunidad.";

  const nacimiento = f.nacimiento.trim();
  const edad = ejercicio - Number(nacimiento);
  if (nacimiento === "") {
    errores.nacimiento = "Escribe tu año de nacimiento.";
  } else if (!/^\d{4}$/.test(nacimiento) || edad < 16 || edad > 120) {
    errores.nacimiento = `Escribe un año de cuatro cifras, entre ${ejercicio - 120} y ${ejercicio - 16}.`;
  }

  const hijos = f.hijos.map((h) => leerHijo(h, reglas, errores));
  const pagadores = f.pagadores.map((p) => leerPagador(p, errores));
  const ahorro = leerAhorro(f.ahorro, errores);
  const ventas = leerVentas(f.ventas, errores);
  const alquiler = leerAlquiler(f.alquiler, errores);
  return Object.keys(errores).length > 0
    ? { errores }
    : { comunidad: f.comunidad, datos: { nacimiento: Number(nacimiento), hijos, pagadores, ahorro, ventas }, alquiler };
}
