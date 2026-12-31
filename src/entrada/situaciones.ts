/** Lo que la web no calcula todavía, con el efecto que suele tener. */
export type Efecto = "mejor" | "peor" | "depende";

export interface Situacion {
  id: string;
  /** Lo que se marca en el formulario. */
  etiqueta: string;
  efecto: Efecto;
  porQue: string;
}

export const SITUACIONES: Situacion[] = [
  {
    id: "discapacidad",
    etiqueta: "Discapacidad reconocida, mía o de un hijo",
    efecto: "mejor",
    porQue: "desde el 33 %, sube la parte de lo que ganas que no paga impuesto.",
  },
  {
    id: "mayores",
    etiqueta: "Padres o abuelos que viven conmigo",
    efecto: "mejor",
    porQue: "si tienen más de 65 años o una discapacidad, y pocos ingresos, también la suben.",
  },
  {
    id: "plan-pensiones",
    etiqueta: "Dinero que metí en un plan de pensiones",
    efecto: "mejor",
    porQue: "se resta de los ingresos, hasta un límite.",
  },
  {
    id: "hipoteca",
    etiqueta: "Hipoteca de mi vivienda, comprada antes de 2013",
    efecto: "mejor",
    porQue: "si ya la deducías, puedes seguir haciéndolo.",
  },
  {
    id: "donativos",
    etiqueta: "Donativos a una ONG o fundación",
    efecto: "mejor",
    porQue: "una parte se resta del impuesto.",
  },
  {
    id: "ventas",
    etiqueta: "Venta de acciones, fondos, criptomonedas o una casa",
    efecto: "depende",
    porQue: "las ganancias pagan impuesto, pero puede que ya te retuvieran una parte. Las pérdidas pueden rebajarlo.",
  },
  {
    id: "extranjero",
    etiqueta: "Dividendos de empresas extranjeras",
    efecto: "mejor",
    porQue: "anótalos en intereses y dividendos, en bruto. Si ya pagaste impuesto en el otro país, puedes recuperar una parte.",
  },
  {
    id: "indemnizacion",
    etiqueta: "Indemnización por despido",
    efecto: "depende",
    porQue: "la parte obligatoria por ley no paga, hasta un límite; el resto, sí.",
  },
  {
    id: "alquilar",
    etiqueta: "Una casa que alquilo a otros",
    efecto: "peor",
    porQue: "lo que ganas con ella, restados los gastos, paga impuesto.",
  },
  {
    id: "segunda-vivienda",
    etiqueta: "Una segunda vivienda para mí, o vacía",
    efecto: "peor",
    porQue: "aunque no te dé dinero, suma una pequeña cantidad a tus ingresos.",
  },
];
