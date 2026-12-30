import { describe, expect, it } from "vitest";
import type { Escala, Fuente } from "@/valores/tipos";
import { estado2025 } from "@/valores/2025/estado";
import { comunidades2025 } from "@/valores/2025/comunidades";
import { estado2026 } from "@/valores/2026/estado";
import { comunidad2026, comunidades2026 } from "@/valores/2026/comunidades";
import { deduccionesSinCalcular2026 } from "@/valores/2026/deducciones-comunidad";

const TODOS = {
  estado2025,
  estado2026,
  ...Object.fromEntries(
    [...comunidades2025, ...comunidades2026].map((c) => [`${c.id} ${c.ejercicio}`, c]),
  ),
};

/** Busca los bloques con importes y exige que cada uno tenga su fuente. */
function bloques(valor: object): object[] {
  return Object.values(valor).filter((v): v is object => typeof v === "object" && v !== null);
}

describe.each(Object.entries(TODOS))("valores de %s", (_, valores) => {
  it("cada bloque tiene norma, enlace oficial, fecha y estado", () => {
    for (const bloque of bloques(valores)) {
      const { fuente = null, fuentes = [fuente] } = bloque as { fuente?: Fuente; fuentes?: Fuente[] };
      expect(fuentes.length).toBeGreaterThan(0);
      for (const fuente of fuentes) {
        expect(fuente?.norma).toBeTruthy();
        expect(fuente?.enlace).toMatch(/^https:\/\/(www\.boe\.es|sede\.agenciatributaria\.gob\.es)\//);
        expect(fuente?.comprobado).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(["definitivo", "provisional"]).toContain(fuente?.estado);
      }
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
      // Alguna ley, como la de Asturias, publica cuotas con redondeos encadenados.
      expect(Math.abs(Number(tramos[i]!.cuotaPrevia) - esperada)).toBeLessThan(0.01);
    }
  });
});

describe("las comunidades", () => {
  it("son 15, sin repetir y por orden alfabético", () => {
    const nombres = comunidades2026.map((c) => c.nombre);
    expect(new Set(comunidades2026.map((c) => c.id)).size).toBe(15);
    expect(nombres).toEqual([...nombres].sort((a, b) => a.localeCompare(b, "es")));
  });

  it("todas avisan de sus deducciones, con su norma", () => {
    expect(Object.keys(deduccionesSinCalcular2026).sort()).toEqual(
      comunidades2026.map((c) => c.id).sort(),
    );
    for (const c of comunidades2026) {
      const { ejemplos, fuente } = deduccionesSinCalcular2026[c.id]!;
      expect(ejemplos.length).toBeGreaterThan(2);
      expect(fuente.enlace).toBe(c.escalaGeneral.fuente.enlace);
    }
  });

  it("solo Extremadura y la Comunitat Valenciana cambian de escala en 2026", () => {
    const distintas = comunidades2026.filter((c, i) => c.escalaGeneral !== comunidades2025[i]!.escalaGeneral);
    expect(distintas.map((c) => c.id).sort()).toEqual(["comunitat-valenciana", "extremadura"]);
  });

  it("rechaza una que no conoce", () => {
    expect(() => comunidad2026("atlantida")).toThrow(RangeError);
  });
});
