import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";

const fuente = leyDelBoe("Decreto Legislativo 1/2014, de las Illes Balears", "BOE-A-2014-6925");

export const baleares2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "baleares",
  nombre: "Illes Balears",
  enFrase: "las Illes Balears",
  escalaGeneral: {
    tramos: [
      { hasta: "10000", cuotaPrevia: "0", tipo: "9" },
      { hasta: "18000", cuotaPrevia: "900", tipo: "11.25" },
      { hasta: "30000", cuotaPrevia: "1800", tipo: "14.25" },
      { hasta: "48000", cuotaPrevia: "3510", tipo: "17.5" },
      { hasta: "70000", cuotaPrevia: "6660", tipo: "19" },
      { hasta: "90000", cuotaPrevia: "10840", tipo: "21.75" },
      { hasta: "120000", cuotaPrevia: "15190", tipo: "22.75" },
      { hasta: "175000", cuotaPrevia: "22015", tipo: "23.75" },
      { hasta: null, cuotaPrevia: "35077.5", tipo: "24.75" },
    ],
    fuente: fuente("art. 1"),
  },
  minimoContribuyente: {
    general: "5550",
    // Desde los 65 años sube un 10 % todo el mínimo, también los 5.550: 555 + 1.265.
    masDe65: "1820",
    masDe75: "1540",
    fuente: fuente("art. 2"),
  },
  minimoHijos: {
    porOrden: ["2400", "2970", "4400", "4950"],
    menorDe3: "2800",
    fuente: fuente("art. 2"),
  },
};
