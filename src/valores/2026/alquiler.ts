import type { ValoresAlquiler } from "../tipos";

/**
 * El decreto tiene efectos desde que entró en vigor y la ley habla de lo pagado
 * «en el período impositivo». El 30-12-2026 no había criterio de la Agencia
 * Tributaria sobre los alquileres pagados antes.
 */
export const alquiler2026: ValoresAlquiler = {
  ejercicio: 2026,
  porcentaje: "10",
  baseMaxima: "11630",
  hastaMaxima: "23007.20",
  coeficiente: "1.163",
  limite: "33007.20",
  dudaDesde: "8 de octubre",
  fuentes: [
    {
      norma: "Ley 35/2006, del IRPF, arts. 67 y 68.6",
      enlace: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764",
      comprobado: "2026-12-30",
      estado: "definitivo",
    },
    {
      norma: "Real Decreto-ley 29/2026, art. 6",
      enlace: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20823",
      comprobado: "2026-12-30",
      estado: "definitivo",
    },
  ],
};
