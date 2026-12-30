import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Decreto Legislativo 1/2018, de Extremadura", "BOE-A-2018-8159");

export const extremadura2025: ValoresComunidad = {
  ...minimosEstatales,
  ejercicio: 2025,
  id: "extremadura",
  nombre: "Extremadura",
  enFrase: "Extremadura",
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "8" },
      { hasta: "20200", cuotaPrevia: "996", tipo: "10" },
      { hasta: "24200", cuotaPrevia: "1771", tipo: "16" },
      { hasta: "35200", cuotaPrevia: "2411", tipo: "17.5" },
      { hasta: "60000", cuotaPrevia: "4336", tipo: "21" },
      { hasta: "80200", cuotaPrevia: "9544", tipo: "23.5" },
      { hasta: "99200", cuotaPrevia: "14291", tipo: "24" },
      { hasta: "120200", cuotaPrevia: "18851", tipo: "24.5" },
      { hasta: null, cuotaPrevia: "23996", tipo: "25" },
    ],
    fuente: fuente("art. 1"),
  },
};
