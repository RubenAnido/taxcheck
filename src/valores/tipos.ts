/** De dónde sale un valor legal. Ningún valor puede publicarse sin esto. */
export interface Fuente {
  /** Norma y artículo, tal como se mostrará al usuario. */
  norma: string;
  enlace: string;
  /** Fecha en que se comprobó contra la fuente, en formato AAAA-MM-DD. */
  comprobado: string;
  estado: "definitivo" | "provisional";
}

/** Los importes y porcentajes van como texto para no perder decimales. */
export type Decimal = string;

export interface Tramo {
  /** Hasta qué base llega el tramo. `null` en el último. */
  hasta: Decimal | null;
  /**
   * Cuota de los tramos anteriores, tal como la publica la norma: ya viene
   * redondeada al céntimo y el cálculo oficial parte de ella.
   */
  cuotaPrevia: Decimal;
  /** Porcentaje: "9.5" es el 9,5 %. */
  tipo: Decimal;
}

export interface Escala {
  tramos: Tramo[];
  fuente: Fuente;
}

export interface MinimoContribuyente {
  general: Decimal;
  /** Aumento desde el año en que se cumplen 65. */
  masDe65: Decimal;
  /** Aumento adicional desde el año en que se cumplen 75. */
  masDe75: Decimal;
  fuente: Fuente;
}

/** Mínimo por descendientes (LIRPF, art. 58). */
export interface MinimoHijos {
  /** Primero, segundo, tercero, y cuarto y siguientes. */
  porOrden: [Decimal, Decimal, Decimal, Decimal];
  /** Aumento por cada hijo menor de 3 años. */
  menorDe3: Decimal;
  fuente: Fuente;
}

export interface ValoresEstado {
  ejercicio: number;
  /** Si ya existe Renta WEB Open de ese año y se han comparado los casos. */
  haySimuladorOficial: boolean;
  escalaGeneral: Escala;
  /** Intereses, dividendos y ventas (LIRPF, arts. 66 y 76). */
  ahorro: {
    /** Cada parte, la del Estado y la de la comunidad, usa esta misma escala. */
    tramos: Tramo[];
    fuentes: Fuente[];
  };
  /** Ventas con pérdidas (LIRPF, art. 49). */
  perdidas: {
    /** Qué porcentaje de los intereses y dividendos pueden rebajar. */
    limite: Decimal;
    /** Años que hay para aprovechar lo que sobre. */
    anos: number;
    fuente: Fuente;
  };
  minimoContribuyente: MinimoContribuyente;
  minimoHijos: MinimoHijos;
  /** Condiciones para que un hijo dé derecho al mínimo. */
  requisitosHijos: {
    /** Tiene que ser menor de esta edad el 31 de diciembre. */
    menorDe: number;
    rentasMaximas: Decimal;
    /** Si declara con más rentas que esto, no da derecho. */
    rentasMaximasSiDeclara: Decimal;
    fuente: Fuente;
  };
  otrosGastosTrabajo: { importe: Decimal; fuente: Fuente };
  /** Reducción por rendimientos del trabajo (LIRPF, art. 20). */
  reduccionTrabajo: {
    maxima: Decimal;
    /** Hasta este rendimiento se aplica la máxima. */
    hastaMaxima: Decimal;
    coeficiente1: Decimal;
    /** Fin del primer descenso. */
    hastaIntermedia: Decimal;
    intermedia: Decimal;
    coeficiente2: Decimal;
    /** Desde este rendimiento ya no hay reducción. */
    limite: Decimal;
    /** Con más que esto en otras rentas, como intereses, no hay reducción. */
    otrasRentas: Decimal;
    fuente: Fuente;
  };
  /** Deducción ligada al salario mínimo (LIRPF, disp. adic. 61.ª). */
  deduccionSalarioMinimo: {
    maxima: Decimal;
    hastaMaxima: Decimal;
    coeficiente: Decimal;
    /** Desde este sueldo íntegro ya no hay deducción. */
    limite: Decimal;
    /** Con más que esto en otras rentas, como el paro, no hay deducción. */
    otrasRentas: Decimal;
    fuente: Fuente;
  };
  /** Rebaja de la base en la declaración conjunta (LIRPF, arts. 82 y 84). */
  conjunta: {
    matrimonio: Decimal;
    /** Una persona sola con hijos, si no vive con el otro progenitor. */
    conHijos: Decimal;
    /** Solo entran los hijos menores de esta edad el 31 de diciembre. */
    hijosMenoresDe: number;
    fuente: Fuente;
  };
  /** Deducción por maternidad y guardería (LIRPF, art. 81). */
  maternidad: {
    porMes: Decimal;
    /** Extra, una vez, si el derecho nace de un alta posterior al parto. */
    altaPosterior: Decimal;
    /** Máximo por guardería de un año entero. */
    guarderiaAnual: Decimal;
    /** Se acaba al cumplir esta edad. */
    menorDe: number;
    /** Año del tercer cumpleaños: último mes de guardería que cuenta. */
    ultimoMesGuarderia: number;
    fuentes: Fuente[];
  };
  /** Hasta qué ingresos del trabajo no hay que declarar (LIRPF, art. 96). */
  obligacionDeclarar: {
    limiteGeneral: Decimal;
    /** Límite si el segundo pagador y los siguientes superan `otrosPagadores`. */
    limiteVariosPagadores: Decimal;
    otrosPagadores: Decimal;
    /** Límite de intereses, dividendos y ganancias con retención, sin descontar gastos. */
    ahorro: Decimal;
    /** Con ventas sin retención solo se libra quien no pasa de esto en total... */
    rentasMinimas: Decimal;
    /** ...y pierde menos de esto. */
    perdidasMinimas: Decimal;
    fuente: Fuente;
  };
  /** Norma que dice cómo calcula cada pagador su retención. */
  retenciones: { fuente: Fuente };
  /** Norma que reparte el IRPF entre el Estado y las comunidades. */
  repartoIrpf: { fuente: Fuente };
}

export interface ValoresComunidad {
  ejercicio: number;
  id: string;
  nombre: string;
  /** Con el artículo que lleve en una frase: «la Región de Murcia». */
  enFrase: string;
  escalaGeneral: Escala;
  minimoContribuyente: MinimoContribuyente;
  minimoHijos: MinimoHijos;
  /**
   * Cataluña: a quien solo declara por tener varios pagadores le descuenta lo
   * que su cuota pase de la del Estado.
   */
  deduccionVariosPagadores?: { fuente: Fuente };
}

/** Tipos de cotización: "23.6" es el 23,6 %. */
export interface TiposCotizacion {
  empresa: Decimal;
  trabajador: Decimal;
}

/** Cotización a la Seguridad Social de un sueldo del Régimen General. */
export interface ValoresCotizacion {
  ejercicio: number;
  conceptos: {
    nombre: string;
    paraQue: string;
    tipos: TiposCotizacion;
    fuente: Fuente;
  }[];
  /** Por encima de este sueldo mensual ya no se cotiza por los conceptos. */
  tope: { mensual: Decimal; fuente: Fuente };
  /** Cuota por la parte del sueldo mensual que pasa del tope. */
  solidaridad: {
    tramos: { hasta: Decimal | null; tipos: TiposCotizacion }[];
    fuente: Fuente;
  };
}

/** Deducción estatal por alquiler de vivienda habitual (LIRPF, art. 68.6). */
export interface ValoresAlquiler {
  ejercicio: number;
  porcentaje: Decimal;
  baseMaxima: Decimal;
  /** Hasta esta base imponible, la base máxima va entera. */
  hastaMaxima: Decimal;
  coeficiente: Decimal;
  /** Desde esta base imponible ya no hay deducción. */
  limite: Decimal;
  /** Día en que entró en vigor, si la norma no aclara qué pagos cuentan. */
  dudaDesde: string | null;
  fuentes: Fuente[];
}
