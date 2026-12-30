import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Decreto Legislativo 62/2008, de Cantabria", "BOCT-c-2008-90028");

export const cantabria2025: ValoresComunidad = {
  ...minimosEstatales,
  ejercicio: 2025,
  id: "cantabria",
  nombre: "Cantabria",
  enFrase: "Cantabria",
  escalaGeneral: {
    tramos: [
      { hasta: "13000", cuotaPrevia: "0", tipo: "8.5" },
      { hasta: "21000", cuotaPrevia: "1105", tipo: "11" },
      { hasta: "35200", cuotaPrevia: "1985", tipo: "14.5" },
      { hasta: "60000", cuotaPrevia: "4044", tipo: "18" },
      { hasta: "90000", cuotaPrevia: "8508", tipo: "22.5" },
      { hasta: null, cuotaPrevia: "15258", tipo: "24.5" },
    ],
    fuente: fuente("art. 1"),
  },
};
