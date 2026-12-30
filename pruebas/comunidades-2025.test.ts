import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosRenta } from "@/motor/renta";
import { comunidades2025 } from "@/valores/2025/comunidades";
import { estado2025 } from "@/valores/2025/estado";
import contraste from "./casos/renta-2025-comunidades.json";

describe(`las otras comunidades coinciden al céntimo con ${contraste.origen}`, () => {
  it.each(contraste.casos)("$id", (caso) => {
    const comunidad = comunidades2025.find((c) => c.id === caso.comunidad)!;
    const r = calcularRenta(caso.datos as DatosRenta, estado2025, comunidad);
    expect({
      "0545": r.cuotaEstatal,
      "0546": r.cuotaAutonomica,
      "0414": r.deduccionSalarioMinimo,
      "0595": r.impuesto,
    }).toMatchObject(caso.simulador);
  });

  it("cada comunidad tiene al menos cinco casos", () => {
    for (const { id } of comunidades2025.filter((c) => c.id !== "madrid")) {
      expect(contraste.casos.filter((c) => c.comunidad === id).length, id).toBeGreaterThanOrEqual(5);
    }
  });
});
