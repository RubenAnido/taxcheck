import type { ValoresComunidad } from "../tipos";
import { estado2025 } from "./estado";

/** Para las comunidades que no fijan mínimos propios. */
export const minimosEstatales: Pick<ValoresComunidad, "minimoContribuyente" | "minimoHijos"> = {
  minimoContribuyente: estado2025.minimoContribuyente,
  minimoHijos: estado2025.minimoHijos,
};
