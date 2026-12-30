import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";

const fuente = leyDelBoe("Decreto Legislativo 2/2014, del Principado de Asturias", "BOE-A-2015-945");

export const asturias2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "asturias",
  nombre: "Asturias",
  enFrase: "Asturias",
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "9" },
      { hasta: "17707.2", cuotaPrevia: "1120.5", tipo: "12" },
      { hasta: "33007.2", cuotaPrevia: "1751.36", tipo: "14" },
      { hasta: "53407.2", cuotaPrevia: "3893.36", tipo: "19.2" },
      { hasta: "70000", cuotaPrevia: "7810.16", tipo: "21.5" },
      { hasta: "90000", cuotaPrevia: "11377.62", tipo: "22.5" },
      { hasta: "175000", cuotaPrevia: "15877.62", tipo: "25" },
      { hasta: null, cuotaPrevia: "37127.62", tipo: "26" },
    ],
    fuente: fuente("art. 2"),
  },
  minimoContribuyente: {
    general: "6105",
    masDe65: "1265",
    masDe75: "1540",
    fuente: fuente("art. 2 bis"),
  },
  minimoHijos: {
    porOrden: ["2640", "2970", "4400", "4950"],
    menorDe3: "3080",
    fuente: fuente("art. 2 ter"),
  },
};
