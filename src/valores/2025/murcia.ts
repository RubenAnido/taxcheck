import type { ValoresComunidad } from "../tipos";
import { leyDelBoe } from "../fuente";
import { minimosEstatales } from "./estatales";

const fuente = leyDelBoe("Decreto Legislativo 1/2010, de la Región de Murcia", "BOE-A-2011-10542");

export const murcia2025: ValoresComunidad = {
  ...minimosEstatales,
  ejercicio: 2025,
  id: "murcia",
  nombre: "Región de Murcia",
  enFrase: "la Región de Murcia",
  escalaGeneral: {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "9.5" },
      { hasta: "20200", cuotaPrevia: "1182.75", tipo: "11.2" },
      { hasta: "34000", cuotaPrevia: "2050.75", tipo: "13.3" },
      { hasta: "60000", cuotaPrevia: "3886.15", tipo: "17.9" },
      { hasta: null, cuotaPrevia: "8540.15", tipo: "22.5" },
    ],
    fuente: fuente("art. 2"),
  },
};
