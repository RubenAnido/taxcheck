import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";

const fuente = leyDelBoe("Ley 5/2021, de Andalucía", "BOE-A-2021-17915");

export const andalucia2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "andalucia",
  nombre: "Andalucía",
  enFrase: "Andalucía",
  escalaGeneral: {
    tramos: [
      { hasta: "13000", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "21100", cuotaPrevia: "1235", tipo: "12" },
      { hasta: "35200", cuotaPrevia: "2207", tipo: "15" },
      { hasta: "60000", cuotaPrevia: "4322", tipo: "18.5" },
      { hasta: null, cuotaPrevia: "8910", tipo: "22.5" },
    ],
    fuente: fuente("art. 23"),
  },
  minimoContribuyente: {
    general: "5790",
    masDe65: "1200",
    masDe75: "1460",
    fuente: fuente("art. 23 bis"),
  },
  minimoHijos: {
    porOrden: ["2510", "2820", "4170", "4700"],
    menorDe3: "2920",
    fuente: fuente("art. 23 bis"),
  },
};
