import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Decreto Legislativo 1/2005, de Aragón", "BOA-d-2005-90006");

export const aragon2025: ValoresComunidad = {
  ...minimosEstatales,
  ejercicio: 2025,
  id: "aragon",
  nombre: "Aragón",
  enFrase: "Aragón",
  escalaGeneral: {
    tramos: [
      { hasta: "13072.5", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "21210", cuotaPrevia: "1241.89", tipo: "12" },
      { hasta: "36960", cuotaPrevia: "2218.39", tipo: "15" },
      { hasta: "52500", cuotaPrevia: "4580.89", tipo: "18.5" },
      { hasta: "60000", cuotaPrevia: "7455.79", tipo: "20.5" },
      { hasta: "80000", cuotaPrevia: "8993.29", tipo: "23" },
      { hasta: "90000", cuotaPrevia: "13593.29", tipo: "24" },
      { hasta: "130000", cuotaPrevia: "15993.29", tipo: "25" },
      { hasta: null, cuotaPrevia: "25993.29", tipo: "25.5" },
    ],
    fuente: fuente("art. 110-1"),
  },
};
