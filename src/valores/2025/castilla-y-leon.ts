import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Decreto Legislativo 1/2013, de Castilla y León", "BOCL-h-2013-90254");

export const castillaYLeon2025: ValoresComunidad = {
  // Los fija la comunidad, pero son iguales que los del Estado.
  minimoContribuyente: { ...minimosEstatales.minimoContribuyente, fuente: fuente("art. 1 bis") },
  minimoHijos: { ...minimosEstatales.minimoHijos, fuente: fuente("art. 1 bis") },
  ejercicio: 2025,
  id: "castilla-y-leon",
  nombre: "Castilla y León",
  enFrase: "Castilla y León",
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "9" },
      { hasta: "20200", cuotaPrevia: "1120.5", tipo: "12" },
      { hasta: "35200", cuotaPrevia: "2050.5", tipo: "14" },
      { hasta: "53407.2", cuotaPrevia: "4150.5", tipo: "18.5" },
      { hasta: null, cuotaPrevia: "7518.83", tipo: "21.5" },
    ],
    fuente: fuente("art. 1"),
  },
};
