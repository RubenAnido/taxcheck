import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosPagador, type DatosRenta } from "@/motor/renta";
import { calcularReparto, type Reparto } from "@/motor/reparto";
import { cotizacion2026 } from "@/valores/2026/cotizacion";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";
import contraste from "./casos/renta-2026-madrid.json";

const pagador = (
  dinerario: string,
  seguridadSocial: string,
  otros: Partial<DatosPagador> = {},
): DatosPagador => ({
  tipo: "empresa",
  dinerario,
  seguridadSocial,
  especie: "0",
  ingresoACuenta: "0",
  ingresoACuentaRepercutido: "0",
  retencion: "0",
  ...otros,
});
const repartirDatos = (datos: DatosRenta) =>
  calcularReparto(datos, calcularRenta(datos, estado2026, madrid2026), cotizacion2026);
const repartir = (...pagadores: DatosPagador[]) =>
  repartirDatos({ nacimiento: 1985, hijos: [], pagadores });

const parte = (r: Reparto, id: string) => r.partes.find((p) => p.id === id);
const enCentimos = (xs: string[]) => xs.reduce((s, x) => s + Math.round(Number(x) * 100), 0);
const cuadra = (r: Reparto) => {
  expect(enCentimos(r.partes.map((p) => p.importe))).toBe(enCentimos([r.total]));
  expect(Math.round(r.partes.reduce((s, p) => s + Number(p.porcentaje) * 10, 0))).toBe(1000);
  if (r.cotizacion) {
    const { conceptos, empresa, trabajador } = r.cotizacion;
    expect(enCentimos(conceptos.map((c) => c.empresa))).toBe(enCentimos([empresa]));
    expect(enCentimos(conceptos.map((c) => c.trabajador))).toBe(enCentimos([trabajador]));
    expect(parte(r, "empresa")?.importe).toBe(empresa);
  }
};

describe("cotización de 2026", () => {
  it("los tipos suman 30,65 % y 6,50 %, y cada valor tiene fuente", () => {
    const { conceptos, tope, solidaridad } = cotizacion2026;
    const suma = (lado: "empresa" | "trabajador") =>
      conceptos.reduce((s, c) => s + Number(c.tipos[lado]), 0);
    expect(suma("empresa")).toBeCloseTo(30.65, 10);
    expect(suma("trabajador")).toBeCloseTo(6.5, 10);
    for (const { fuente } of [...conceptos, tope, solidaridad]) {
      expect(fuente.enlace).toMatch(/^https:\/\/www\.boe\.es\//);
      expect(fuente.comprobado).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe("lo que pone la empresa", () => {
  it("30.000 € brutos: la persona paga 1.950 € y la empresa 9.195 €", () => {
    const r = repartir(pagador("30000", "1950"));
    expect(r.cotizacion).toMatchObject({ empresa: "9195.00", trabajador: "1950.00" });
    expect(r.cotizacion?.conceptos[0]).toMatchObject({ empresa: "7080.00", trabajador: "1410.00" });
    expect(r.cotizacion?.conceptos).toHaveLength(5);
    expect(r.total).toBe("39195.00");
  });

  // Doce meses de 9.000 €. Trabajador: 61.214,40 × 6,5 % + 12 × (510,12 × 0,19 %
  // + 2.040,48 × 0,21 % + 1.348,20 × 0,24 %) = 4.080,81. Empresa: 18.762,21 +
  // 12 × (510,12 × 0,96 % + 2.040,48 × 1,04 % + 1.348,20 × 1,22 %) = 19.273,00.
  it("por encima del tope añade la cuota de solidaridad", () => {
    const r = repartir(pagador("108000", "4080.81"));
    expect(r.cotizacion?.conceptos).toHaveLength(6);
    expect(Number(r.cotizacion?.empresa)).toBeCloseTo(19273.0, 0);
    expect(r.cotizacion?.trabajador).toBe("4080.81");
    cuadra(r);
  });

  it("no inventa un sueldo por encima del tope si no se cobró", () => {
    // 4.300 € cotizados con 62.000 € de sueldo: el exceso máximo son 785,60 €.
    const r = repartir(pagador("62000", "4300"));
    expect(Number(r.cotizacion?.empresa)).toBeCloseTo(18762.21 + 785.6 * 0.0096, 1);
    cuadra(r);
  });

  it("sin cotización no estima nada", () => {
    const r = repartir(pagador("20000", "0"));
    expect(r).toMatchObject({ cotizacion: null, estimado: false, total: "20000.00" });
    expect(parte(r, "empresa")).toBeUndefined();
    cuadra(r);
  });

  it("suma las empresas y deja fuera el paro", () => {
    const r = repartir(
      pagador("18000", "1170"),
      pagador("6000", "390"),
      pagador("5000", "235", { tipo: "paro" }),
    );
    expect(r.cotizacion).toMatchObject({ empresa: "7356.00", trabajador: "1560.00" });
    expect(r.cotizadoEnParo).toBe("235.00");
    expect(parte(r, "seguridad-social")?.importe).toBe("1795.00");
    cuadra(r);
  });
});

describe("a dónde va cada euro", () => {
  it("la deducción por salario mínimo va aparte, sin repartirla", () => {
    const r = repartir(pagador("18000", "1170"));
    const { comunidad, estado, deduccion } = r.desgloseIrpf!;
    expect(enCentimos([comunidad, estado]) - enCentimos([deduccion])).toBe(
      enCentimos([parte(r, "irpf")!.importe]),
    );
    expect(parte(r, "estado")).toBeUndefined();
    const sinDeduccion = repartir(pagador("30000", "1950"));
    expect(sinDeduccion.desgloseIrpf).toBeNull();
    expect(parte(sinDeduccion, "irpf")).toBeUndefined();
  });

  it("solo es estimada la parte de la empresa", () => {
    const estimadas = repartir(pagador("30000", "1950")).partes.filter(
      (p) => p.exactitud === "estimado",
    );
    expect(estimadas.map((p) => p.id)).toEqual(["empresa"]);
  });

  it("las partes suman siempre el total", () => {
    for (let bruto = 333.33; bruto <= 130_000; bruto += 333.33) {
      cuadra(repartir(pagador(bruto.toFixed(2), (Math.min(bruto, 61214.4) * 0.065).toFixed(2))));
    }
    for (const { datos } of contraste.casos) cuadra(repartirDatos(datos as DatosRenta));
  });
});
