import type { ValoresEstado } from "../tipos";
import { estado2025 } from "../2025/estado";

/**
 * En 2026 solo cambia la deducción ligada al salario mínimo. La escala, el
 * mínimo personal y por hijos, los gastos, la reducción y la obligación de declarar siguen
 * como en 2025: comprobado en la ley consolidada el 30-12-2026.
 */
export const estado2026: ValoresEstado = {
  ...estado2025,
  ejercicio: 2026,
  haySimuladorOficial: false,
  deduccionSalarioMinimo: {
    maxima: "590.89",
    hastaMaxima: "17094",
    coeficiente: "0.2",
    limite: "20048.45",
    otrasRentas: "6500",
    fuente: {
      norma:
        "Ley 35/2006, del IRPF, disp. adic. 61.ª, según el Real Decreto-ley 5/2026, art. 28",
      enlace: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3810",
      comprobado: "2026-12-30",
      estado: "definitivo",
    },
  },
};
