import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Ley 8/2013, de Castilla-La Mancha", "BOE-A-2014-1368");

export const castillaLaMancha2025: ValoresComunidad = {
  ...minimosEstatales,
  ejercicio: 2025,
  id: "castilla-la-mancha",
  nombre: "Castilla-La Mancha",
  enFrase: "Castilla-La Mancha",
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "20200", cuotaPrevia: "1182.75", tipo: "12" },
      { hasta: "35200", cuotaPrevia: "2112.75", tipo: "15" },
      { hasta: "60000", cuotaPrevia: "4362.75", tipo: "18.5" },
      { hasta: null, cuotaPrevia: "8950.75", tipo: "22.5" },
    ],
    fuente: fuente("art. 13 bis"),
  },
};
