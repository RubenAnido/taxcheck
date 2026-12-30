import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";

const fuente = leyDelBoe("Ley 13/1997, de la Comunitat Valenciana", "BOE-A-1998-8202");

export const comunitatValenciana2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "comunitat-valenciana",
  nombre: "Comunitat Valenciana",
  enFrase: "la Comunitat Valenciana",
  escalaGeneral: {
    tramos: [
      { hasta: "12000", cuotaPrevia: "0", tipo: "9" },
      { hasta: "22000", cuotaPrevia: "1080", tipo: "12" },
      { hasta: "32000", cuotaPrevia: "2280", tipo: "15" },
      { hasta: "42000", cuotaPrevia: "3780", tipo: "17.5" },
      { hasta: "52000", cuotaPrevia: "5530", tipo: "20" },
      { hasta: "62000", cuotaPrevia: "7530", tipo: "22.5" },
      { hasta: "72000", cuotaPrevia: "9780", tipo: "25" },
      { hasta: "100000", cuotaPrevia: "12280", tipo: "26.5" },
      { hasta: "150000", cuotaPrevia: "19700", tipo: "27.5" },
      { hasta: "200000", cuotaPrevia: "33450", tipo: "28.5" },
      { hasta: null, cuotaPrevia: "47700", tipo: "29.5" },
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
    fuente: fuente("art. 2 bis"),
  },
};
