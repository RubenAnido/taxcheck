import type { Fuente, ValoresComunidad } from "../tipos";

const fuente = (articulo: string): Fuente => ({
  norma: `Decreto Legislativo 1/2010, de la Comunidad de Madrid, ${articulo}`,
  enlace: "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068",
  comprobado: "2026-12-30",
  estado: "definitivo",
});

export const madrid2025: ValoresComunidad = {
  ejercicio: 2025,
  id: "madrid",
  nombre: "Comunidad de Madrid",
  escalaGeneral: {
    tramos: [
      { hasta: "13362.22", cuotaPrevia: "0", tipo: "8.5" },
      { hasta: "19004.63", cuotaPrevia: "1135.79", tipo: "10.7" },
      { hasta: "35425.68", cuotaPrevia: "1739.53", tipo: "12.8" },
      { hasta: "57320.40", cuotaPrevia: "3841.42", tipo: "17.4" },
      { hasta: null, cuotaPrevia: "7651.10", tipo: "20.5" },
    ],
    fuente: fuente("art. 1"),
  },
  minimoContribuyente: {
    general: "5956.65",
    masDe65: "1234.26",
    masDe75: "1502.58",
    fuente: fuente("art. 2"),
  },
  minimoHijos: {
    porOrden: ["2575.85", "2897.83", "4400", "4950"],
    menorDe3: "3005.16",
    fuente: fuente("art. 2 bis"),
  },
};
