import { describe, expect, it } from "vitest";
import { AHORRO_VACIO, VENTAS_VACIAS, ALQUILER_VACIO, leerFormulario, pagadorVacio, type AlquilerEscrito } from "@/entrada/renta";
import { calcularAlquiler } from "@/motor/alquiler";
import { calcularRenta, type ResultadoRenta } from "@/motor/renta";
import { alquiler2026 } from "@/valores/2026/alquiler";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";

const renta = (dinerario: string, seguridadSocial: string) =>
  calcularRenta(
    {
      nacimiento: 1990,
      hijos: [],
      pagadores: [
        {
          tipo: "empresa",
          dinerario,
          seguridadSocial,
          especie: "0",
          ingresoACuenta: "0",
          ingresoACuentaRepercutido: "0",
          retencion: "0",
        },
      ],
    },
    estado2026,
    madrid2026,
  );
const calcular = (r: ResultadoRenta, anual: string, desdeVigor = "0", otraVivienda = false) =>
  calcularAlquiler({ anual, desdeVigor, otraVivienda }, r, alquiler2026);
/** Una renta con la base que haga falta para probar los límites. */
const conBase = (baseLiquidable: string): ResultadoRenta => ({
  ...renta("35000", "2275"),
  baseLiquidable,
});
const ahorros = (r: ResultadoRenta, ...alquiler: [string, string?, boolean?]) =>
  calcular(r, ...alquiler).escenarios.map((e) => e.ahorro);

describe("deducción estatal por alquiler", () => {
  it("cada valor tiene norma, enlace oficial y fecha", () => {
    for (const fuente of alquiler2026.fuentes) {
      expect(fuente.enlace).toMatch(/^https:\/\/www\.boe\.es\//);
      expect(fuente.comprobado).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("es el 10 % de lo pagado, con los dos escenarios", () => {
    const r = renta("25000", "1625"); // tributa por 21.375 €
    const a = calcular(r, "9000", "1500");
    expect(a.escenarios.map((e) => e.ahorro)).toEqual(["900.00", "150.00"]);
    expect(Number(a.escenarios[0]!.resultado)).toBeCloseTo(Number(r.resultado) - 900, 2);
  });

  it.each([
    ["23007.19", "1163.00"],
    ["23007.20", "1163.00"],
    ["23007.21", "1163.00"], // 11.629,99 € × 10 %
    ["28007.20", "581.50"], // 11.630 − 1,163 × 5.000 = 5.815 €
    ["33007.19", "0.00"],
  ])("con base imponible de %s €, el máximo es %s €", (base, maximo) => {
    expect(ahorros(conBase(base), "20000")[0]).toBe(maximo);
  });

  it("no corresponde desde 33.007,20 € ni con otra vivienda cerca", () => {
    expect(calcular(conBase("33007.20"), "9000")).toMatchObject({ escenarios: [] });
    expect(calcular(renta("25000", "1625"), "9000", "0", true).escenarios).toEqual([]);
  });

  it("no puede pasar de la parte del Estado ni dejar el impuesto bajo cero", () => {
    const r = renta("19500", "1267.50");
    for (const ahorro of ahorros(r, "20000", "20000")) {
      expect(Number(ahorro)).toBeLessThanOrEqual(Number(r.cuotaEstatal));
      expect(Number(ahorro)).toBeLessThanOrEqual(Number(r.impuesto));
    }
    expect(calcular(renta("17094", "1111.11"), "6000").escenarios).toEqual([]);
  });

  it("no toca el resultado principal", () => {
    const r = renta("25000", "1625");
    const antes = structuredClone(r);
    calcular(r, "9000", "1500");
    expect(r).toEqual(antes);
  });
});

describe("el alquiler en el formulario", () => {
  const leer = (alquiler: Partial<AlquilerEscrito>) => {
    const pagador = { ...pagadorVacio(0), dinerario: "25000", seguridadSocial: "1625", retencion: "0" };
    return leerFormulario(
      {
        ahorro: AHORRO_VACIO, ventas: VENTAS_VACIAS, comunidad: "madrid", nacimiento: "1990", hijos: [], pagadores: [pagador], alquiler: { ...ALQUILER_VACIO, ...alquiler } },
      estado2026
    );
  };

  it("vacío o cero es no vivir de alquiler", () => {
    expect(leer({})).toMatchObject({ alquiler: null });
    expect(leer({ anual: "0", desdeVigor: "0" })).toMatchObject({ alquiler: null });
  });

  it("lee los importes", () => {
    expect(leer({ anual: "9.000", desdeVigor: "1.500,50" })).toMatchObject({
      alquiler: { anual: "9000", desdeVigor: "1500.50", otraVivienda: false },
    });
  });

  it.each([
    [{ anual: "9000" }, "alquiler-desde"],
    [{ desdeVigor: "1500" }, "alquiler-anual"],
    [{ anual: "nueve", desdeVigor: "0" }, "alquiler-anual"],
    [{ anual: "1000", desdeVigor: "1000,01" }, "alquiler-desde"],
  ])("%j da error en %s", (alquiler, campo) => {
    const leido = leer(alquiler);
    expect("errores" in leido && Object.keys(leido.errores)).toEqual([campo]);
  });
});
