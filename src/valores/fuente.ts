import type { Fuente } from "./tipos";

/** Prepara las fuentes de una misma ley del BOE: solo cambia el artículo. */
export const leyDelBoe =
  (norma: string, id: string, comprobado = "2026-12-30") =>
  (articulo: string): Fuente => ({
    norma: `${norma}, ${articulo}`,
    enlace: `https://www.boe.es/buscar/act.php?id=${id}`,
    comprobado,
    estado: "definitivo",
  });
