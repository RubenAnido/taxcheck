import { comunidades2025 } from "../2025/comunidades";
import { leyDelBoe } from "../fuente";
import type { Escala, ValoresComunidad } from "../tipos";

/**
 * Solo dos comunidades tienen otra escala en 2026. Las demás escalas y todos
 * los mínimos siguen como en 2025: el 30-12-2026 se comparó en el BOE el texto
 * vigente al final de cada año. Las leyes que aún no estaban en el BOE se
 * leyeron en su boletín: ver docs/normas/README.md.
 */
const ESCALAS_2026: Record<string, Escala> = {
  "comunitat-valenciana": {
    tramos: [
      { hasta: "12000", cuotaPrevia: "0", tipo: "8.8" },
      { hasta: "22000", cuotaPrevia: "1056", tipo: "11.7" },
      { hasta: "32000", cuotaPrevia: "2226", tipo: "14.6" },
      { hasta: "42000", cuotaPrevia: "3686", tipo: "17" },
      { hasta: "52000", cuotaPrevia: "5386", tipo: "19.4" },
      { hasta: "62000", cuotaPrevia: "7326", tipo: "21.9" },
      { hasta: "72000", cuotaPrevia: "9516", tipo: "24.4" },
      { hasta: "100000", cuotaPrevia: "11956", tipo: "26.1" },
      { hasta: "150000", cuotaPrevia: "19264", tipo: "27.35" },
      { hasta: "200000", cuotaPrevia: "32939", tipo: "28.35" },
      { hasta: null, cuotaPrevia: "47114", tipo: "29.35" },
    ],
    fuente: leyDelBoe("Ley 13/1997, de la Comunitat Valenciana", "BOE-A-1998-8202")("art. 2"),
  },
  "extremadura": {
    tramos: [
      { hasta: "12450", cuotaPrevia: "0", tipo: "7.75" },
      { hasta: "20200", cuotaPrevia: "964.88", tipo: "9.75" },
      { hasta: "24200", cuotaPrevia: "1720.5", tipo: "16" },
      { hasta: "35200", cuotaPrevia: "2360.5", tipo: "17.5" },
      { hasta: "60000", cuotaPrevia: "4285.5", tipo: "21" },
      { hasta: "80200", cuotaPrevia: "9493.5", tipo: "23.5" },
      { hasta: "99200", cuotaPrevia: "14240.5", tipo: "24" },
      { hasta: "120200", cuotaPrevia: "18800.5", tipo: "24.5" },
      { hasta: null, cuotaPrevia: "23945.5", tipo: "25" },
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2018, de Extremadura", "BOE-A-2018-8159")("art. 1"),
  },
};

export const comunidades2026: ValoresComunidad[] = comunidades2025.map((c) => ({
  ...c,
  ejercicio: 2026,
  escalaGeneral: ESCALAS_2026[c.id] ?? c.escalaGeneral,
}));

export function comunidad2026(id: string): ValoresComunidad {
  const comunidad = comunidades2026.find((c) => c.id === id);
  if (!comunidad) throw new RangeError(`Comunidad desconocida: ${id}`);
  return comunidad;
}
