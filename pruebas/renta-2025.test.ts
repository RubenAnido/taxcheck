import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosPagador, type DatosRenta } from "@/motor/renta";
import { estado2025 } from "@/valores/2025/estado";
import { madrid2025 } from "@/valores/2025/madrid";
import contraste from "./casos/renta-2025-madrid.json";

const pagador = (cambios: Partial<DatosPagador> = {}): DatosPagador => ({
  tipo: "empresa",
  dinerario: "30000",
  especie: "0",
  ingresoACuenta: "0",
  ingresoACuentaRepercutido: "0",
  seguridadSocial: "1944",
  retencion: "4000",
  ...cambios,
});
const calcular = (cambios: Partial<DatosPagador> = {}, nacimiento = 1985) =>
  calcularRenta({ nacimiento, hijos: [], pagadores: [pagador(cambios)] }, estado2025, madrid2025);

describe(`coincide al céntimo con ${contraste.origen}`, () => {
  it.each(contraste.casos)("$id", ({ datos, simulador }) => {
    const r = calcularRenta(datos as DatosRenta, estado2025, madrid2025);
    expect({
      "0012": r.ingresosIntegros,
      "0017": r.rendimientoPrevio,
      "0023": r.reduccionTrabajo,
      "0025": r.baseLiquidable,
      "0545": r.cuotaEstatal,
      "0546": r.cuotaAutonomica,
      "0414": r.deduccionSalarioMinimo,
      "0595": r.impuesto,
    }).toMatchObject(simulador);
  });
});

describe("explicación", () => {
  it("los pasos cuentan lo mismo que el resultado", () => {
    const r = calcular();
    const importe = (id: string) => r.pasos.find((p) => p.id === id)?.importe;
    expect(importe("ingresos")).toBe(r.ingresosIntegros);
    expect(importe("cuota-estado")).toBe(r.cuotaEstatal);
    expect(importe("cuota-comunidad")).toBe(r.cuotaAutonomica);
    expect(importe("resultado")).toBe(r.resultado.replace("-", ""));
  });

  it("cada paso dice la cuenta, el motivo y la norma", () => {
    for (const paso of calcular().pasos) {
      expect(paso.queEs, paso.id).not.toBe("");
      expect(paso.operacion, paso.id).not.toBe("");
      expect(paso.motivo, paso.id).not.toBe("");
      expect(paso.fuentes.length, paso.id).toBeGreaterThan(0);
    }
  });

  it("explica también lo que no se aplica", () => {
    const paso = calcular().pasos.find((p) => p.id === "deduccion-salario-minimo");
    expect(paso?.motivo).toContain("No se aplica");
    expect(paso?.motivo).toContain("18.276,00\u00a0€");
  });
});

describe("propiedades", () => {
  it("ganar más no deja menos dinero", () => {
    let anterior = -Infinity;
    for (let bruto = 0; bruto <= 90_000; bruto += 50) {
      const cotizado = (bruto * 0.0648).toFixed(2);
      const r = calcular({ dinerario: String(bruto), seguridadSocial: cotizado, retencion: "0" });
      const queda = bruto - Number(cotizado) - Number(r.impuesto);
      expect(queda, `con ${bruto} €`).toBeGreaterThanOrEqual(anterior);
      anterior = queda;
    }
  });

  it("la retención cambia el resultado, no el impuesto", () => {
    const a = calcular({ retencion: "0" });
    const b = calcular({ retencion: "5000.55" });
    expect(b.impuesto).toBe(a.impuesto);
    expect(Number(a.resultado) - Number(b.resultado)).toBeCloseTo(5000.55, 2);
  });
});

describe("datos no válidos", () => {
  it.each(["", "-1", "1.234,50", "10.005", "NaN", "1e5"])("rechaza el importe «%s»", (dinerario) => {
    expect(() => calcular({ dinerario })).toThrow(RangeError);
  });

  it("rechaza datos que se contradicen", () => {
    expect(() => calcular({ ingresoACuentaRepercutido: "10" })).toThrow(/repercutido/);
    expect(() => calcular({ seguridadSocial: "30000.01" })).toThrow(/Seguridad Social/);
    expect(() => calcular({}, 2026)).toThrow(/nacimiento/);
  });
});
