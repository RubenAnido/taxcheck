import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Decreto Legislativo 1/2024, de Cataluña", "BOE-A-2024-6951");

export const cataluna2025: ValoresComunidad = {
  minimoContribuyente: { ...minimosEstatales.minimoContribuyente, fuente: fuente("art. 611-2") },
  minimoHijos: minimosEstatales.minimoHijos,
  ejercicio: 2025,
  id: "cataluna",
  nombre: "Cataluña",
  enFrase: "Cataluña",
  deduccionVariosPagadores: { fuente: fuente("art. 612-10") },
  escalaGeneral: {
    tramos: [
      { hasta: "12500", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "22000", cuotaPrevia: "1187.5", tipo: "12.5" },
      { hasta: "33000", cuotaPrevia: "2375", tipo: "16" },
      { hasta: "53000", cuotaPrevia: "4135", tipo: "19" },
      { hasta: "90000", cuotaPrevia: "7935", tipo: "21.5" },
      { hasta: "120000", cuotaPrevia: "15890", tipo: "23.5" },
      { hasta: "175000", cuotaPrevia: "22940", tipo: "24.5" },
      { hasta: null, cuotaPrevia: "36415", tipo: "25.5" },
    ],
    fuente: fuente("art. 611-1"),
  },
};
