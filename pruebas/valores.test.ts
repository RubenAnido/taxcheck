import { describe, expect, it } from "vitest";
import type { Escala, Fuente } from "@/valores/tipos";
import { estado2025 } from "@/valores/2025/estado";
import { madrid2025 } from "@/valores/2025/madrid";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";

const TODOS = { estado2025, madrid2025, estado2026, madrid2026 };

/** Busca los bloques con importes y exige que cada uno tenga su fuente. */
function bloques(valor: object): object[] {
  return Object.values(valor).filter((v): v is object => typeof v === "object" && v !== null);
}

describe.each(Object.entries(TODOS))("valores de %s", (_, valores) => {
  it("cada bloque tiene norma, enlace oficial, fecha y estado", () => {
    for (const bloque of bloques(valores)) {
      const fuente = (bloque as { fuente?: Fuente }).fuente;
      expect(fuente?.norma).toBeTruthy();
      expect(fuente?.enlace).toMatch(/^https:\/\/(www\.boe\.es|sede\.agenciatributaria\.gob\.es)\//);
      expect(fuente?.comprobado).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(["definitivo", "provisional"]).toContain(fuente?.estado);
    }
  });

  it("la escala sube siempre y solo el último tramo queda abierto", () => {
    const { tramos } = valores.escalaGeneral as Escala;
    tramos.forEach((tramo, i) => {
      expect(tramo.hasta === null).toBe(i === tramos.length - 1);
      const previo = tramos[i - 1];
      if (!previo) return expect(tramo.cuotaPrevia).toBe("0");
      expect(Number(tramo.tipo)).toBeGreaterThan(Number(previo.tipo));
      if (tramo.hasta) expect(Number(tramo.hasta)).toBeGreaterThan(Number(previo.hasta));
    });
  });

  it("la cuota publicada en cada tramo cuadra con el anterior", () => {
    const { tramos } = valores.escalaGeneral as Escala;
    for (let i = 1; i < tramos.length; i++) {
      const previo = tramos[i - 1]!;
      const desde = Number(tramos[i - 2]?.hasta ?? 0);
      const esperada =
        Number(previo.cuotaPrevia) + ((Number(previo.hasta) - desde) * Number(previo.tipo)) / 100;
      expect(Math.abs(Number(tramos[i]!.cuotaPrevia) - esperada)).toBeLessThan(0.006);
    }
  });
});
