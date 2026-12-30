import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";

const fuente = leyDelBoe("Decreto Legislativo 1/2009, de Canarias", "BOC-j-2009-90008");

export const canarias2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "canarias",
  nombre: "Canarias",
  enFrase: "Canarias",
  // La Ley 9/2025 la publicó a finales de año con efectos desde el 1 de enero de 2025.
  escalaGeneral: {
    tramos: [
      { hasta: "13748", cuotaPrevia: "0", tipo: "9" },
      { hasta: "19422", cuotaPrevia: "1237.32", tipo: "11.5" },
      { hasta: "35924", cuotaPrevia: "1889.83", tipo: "14" },
      { hasta: "57566", cuotaPrevia: "4200.11", tipo: "18.5" },
      { hasta: "93268", cuotaPrevia: "8203.88", tipo: "23.5" },
      { hasta: "123745", cuotaPrevia: "16593.85", tipo: "25" },
      { hasta: null, cuotaPrevia: "24213.1", tipo: "26" },
    ],
    fuente: fuente("art. 18 bis"),
  },
  minimoContribuyente: {
    general: "5606",
    masDe65: "1162",
    masDe75: "1414",
    fuente: fuente("art. 18 quater"),
  },
  minimoHijos: {
    porOrden: ["2424", "2727", "4040", "4545"],
    menorDe3: "2828",
    fuente: fuente("art. 18 quater"),
  },
};
