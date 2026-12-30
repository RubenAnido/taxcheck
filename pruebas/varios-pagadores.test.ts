import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosPagador } from "@/motor/renta";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";

const p = (
  dinerario: string,
  seguridadSocial = "0",
  retencion = "0",
  tipo: DatosPagador["tipo"] = "empresa",
): DatosPagador => ({
  tipo,
  dinerario,
  seguridadSocial,
  retencion,
  especie: "0",
  ingresoACuenta: "0",
  ingresoACuentaRepercutido: "0",
});
const calcular = (...pagadores: DatosPagador[]) =>
  calcularRenta({ nacimiento: 1985, hijos: [], pagadores }, estado2026, madrid2026);
const motivo = (r: ReturnType<typeof calcular>) =>
  r.pasos.find((x) => x.id === "deduccion-salario-minimo")?.motivo;

describe("varios pagadores", () => {
  it("dos empresas pagan el mismo impuesto que una con la suma", () => {
    const dos = calcular(p("18000", "1170", "500"), p("12000", "780", "240"));
    const una = calcular(p("30000", "1950", "740"));
    expect(dos.impuesto).toBe(una.impuesto);
    expect(dos.resultado).toBe(una.resultado);
  });

  it("dice qué retuvo cada uno y cuánto habría hecho falta", () => {
    const r = calcular(p("18000", "1170", "540"), p("12000", "780"));
    expect(r.retenciones).toEqual([
      { nombre: "Empresa 1", ingresos: "18000.00", retenido: "540.00", porcentaje: "3.00" },
      { nombre: "Empresa 2", ingresos: "12000.00", retenido: "0.00", porcentaje: "0.00" },
    ]);
    // 4.598,02 entre 30.000
    expect(r.porcentajeImpuesto).toBe("15.33");
  });

  it("el orden de los pagadores no cambia nada", () => {
    const a = p("12000", "780", "100");
    const b = p("7000", "329", "0", "paro");
    const { impuesto, resultado, obligacion } = calcular(a, b);
    expect(calcular(b, a)).toMatchObject({ impuesto, resultado, obligacion });
  });

  it("no acepta una declaración sin pagadores", () => {
    expect(() => calcular()).toThrow(/pagador/);
  });
});

describe("el paro y la deducción ligada al salario mínimo", () => {
  it("el paro solo no da derecho", () => {
    const r = calcular(p("17000", "800", "0", "paro"));
    expect(r.deduccionSalarioMinimo).toBe("0.00");
    expect(motivo(r)).toContain("solo para sueldos");
  });

  it("se pierde con demasiado paro, justo al pasar el límite", () => {
    // Neto total de 16.000 €: a cada parte se le resta un octavo.
    const con = (paro: string) => calcular(p("9000", "428.57"), p(paro, "0", "0", "paro"));
    expect(Number(con("7428.57").deduccionSalarioMinimo)).toBeGreaterThan(0);
    expect(con("7429.72").deduccionSalarioMinimo).toBe("0.00");
    expect(motivo(con("7429.72"))).toContain("6.500,00\u00a0€");
  });

  it("el límite de sueldo no cuenta el paro", () => {
    const r = calcular(p("17000", "1105"), p("4000", "188", "0", "paro"));
    expect(r.deduccionSalarioMinimo).toBe("590.89");
  });
});

describe("obligación de declarar", () => {
  it.each([
    [["22000"], false],
    [["22000.01"], true],
    [["20500", "1500"], false],
    [["20500", "1500.01"], true],
    [["14376", "1500"], false],
    [["14375.99", "1500.01"], false],
    [["14376", "1500.01"], true],
    // El segundo pagador es el que menos paga, no el que se escribe después.
    [["1500", "20000"], false],
    [["14000", "800", "800"], false],
    [["15000", "800", "800"], true],
  ])("con %j, obligado: %s", (importes, obligado) => {
    expect(calcular(...importes.map((x) => p(x))).obligacion.obligado).toBe(obligado);
  });

  it("el paro cuenta como otro pagador", () => {
    const r = calcular(p("14000"), p("4000", "0", "0", "paro"));
    expect(r.obligacion.obligado).toBe(true);
    expect(r.obligacion.motivo).toContain("15.876,00\u00a0€");
  });
});
