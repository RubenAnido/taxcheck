import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";

const fuente = leyDelBoe("Decreto Legislativo 1/2011, de Galicia", "BOE-A-2011-18161");

export const galicia2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "galicia",
  nombre: "Galicia",
  enFrase: "Galicia",
  escalaGeneral: {
    tramos: [
      { hasta: "12985.35", cuotaPrevia: "0", tipo: "9" },
      { hasta: "21068.6", cuotaPrevia: "1168.68", tipo: "11.65" },
      { hasta: "35200", cuotaPrevia: "2110.38", tipo: "14.9" },
      { hasta: "60000", cuotaPrevia: "4215.96", tipo: "18.4" },
      { hasta: null, cuotaPrevia: "8779.16", tipo: "22.5" },
    ],
    fuente: fuente("art. 4"),
  },
  minimoContribuyente: {
    general: "5789",
    masDe65: "1199",
    masDe75: "1460",
    fuente: fuente("art. 4 bis"),
  },
  minimoHijos: {
    porOrden: ["2503", "2816", "4172", "4694"],
    menorDe3: "2920",
    fuente: fuente("art. 4 bis"),
  },
};
