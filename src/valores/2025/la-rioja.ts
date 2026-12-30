import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Ley 10/2017, de La Rioja", "BOE-A-2017-13750");

export const laRioja2025: ValoresComunidad = {
  ...minimosEstatales,
  ejercicio: 2025,
  id: "la-rioja",
  nombre: "La Rioja",
  enFrase: "La Rioja",
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "8" },
      { hasta: "20200", cuotaPrevia: "996", tipo: "10.6" },
      { hasta: "35200", cuotaPrevia: "1817.5", tipo: "13.6" },
      { hasta: "40000", cuotaPrevia: "3857.5", tipo: "17.8" },
      { hasta: "50000", cuotaPrevia: "4711.9", tipo: "18.3" },
      { hasta: "60000", cuotaPrevia: "6541.9", tipo: "19" },
      { hasta: "120000", cuotaPrevia: "8441.9", tipo: "24.5" },
      { hasta: null, cuotaPrevia: "23141.9", tipo: "27" },
    ],
    fuente: fuente("art. 31"),
  },
};
