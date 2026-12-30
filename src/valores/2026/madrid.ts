import type { ValoresComunidad } from "../tipos";
import { madrid2025 } from "../2025/madrid";

/**
 * La escala y los mínimos no cambian desde 2023. El 30-12-2026 el texto
 * consolidado del BOE no recogía aún la Ley 12/2026, de 28 de diciembre: se
 * comprobó en el BOCM n.º 311 que no toca los arts. 1, 2 y 2 bis y rige desde 2027.
 */
export const madrid2026: ValoresComunidad = { ...madrid2025, ejercicio: 2026 };
