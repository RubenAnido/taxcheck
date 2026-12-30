import { describe, expect, it } from "vitest";
import { leerFormulario, MATERNIDAD_VACIA, FORMULARIO_VACIO, idMaternidad, pagadorVacio, type MaternidadEscrita } from "@/entrada/renta";
import type { DatosMaternidad } from "@/motor/maternidad";
import { calcularRenta, type DatosRenta } from "@/motor/renta";
import { calcularReparto } from "@/motor/reparto";
import { comunidades2025 } from "@/valores/2025/comunidades";
import { estado2025 } from "@/valores/2025/estado";
import { comunidad2026 } from "@/valores/2026/comunidades";
import { cotizacion2026 } from "@/valores/2026/cotizacion";
import { estado2026 } from "@/valores/2026/estado";
import contraste from "./casos/renta-2025-deducciones.json";

const pagador = (dinerario: string, seguridadSocial = "0", retencion = "0") => ({
  tipo: "empresa" as const,
  dinerario,
  seguridadSocial,
  retencion,
  especie: "0",
  ingresoACuenta: "0",
  ingresoACuentaRepercutido: "0",
});

describe(`maternidad y Cataluña coinciden con ${contraste.origen}`, () => {
  it.each(contraste.casos)("$id", (caso) => {
    const comunidad = comunidades2025.find((c) => c.id === caso.comunidad)!;
    const r = calcularRenta(caso.datos as DatosRenta, estado2025, comunidad);
    expect({
      "0545": r.cuotaEstatal,
      "0546": r.cuotaAutonomica,
      "0564": r.deduccionComunidad,
      "0571": r.cuotaLiquidaAutonomica,
      "0414": r.deduccionSalarioMinimo,
      "0595": r.impuesto,
      "0610": (Number(r.impuesto) - Number(r.pagosACuenta)).toFixed(2),
      "0611": r.maternidad?.deduccion,
      "0612": r.maternidad?.anticipado,
      "0613": r.maternidad?.guarderia,
    }).toMatchObject(caso.simulador);
  });
});

describe("maternidad en 2026", () => {
  const calcular = (nacimiento: number, m: Partial<DatosMaternidad> = {}) =>
    calcularRenta(
      {
        nacimiento: 1990,
        hijos: [
          {
            nacimiento,
            reparto: "mitad",
            maternidad: { mesNacimiento: 6, altaPosterior: null, anticipado: "0", guarderia: null, ...m },
          },
        ],
        pagadores: [pagador("16000", "1040")],
      },
      estado2026,
      comunidad2026("madrid"),
    );

  it("se cobra aunque el impuesto sea cero", () => {
    const r = calcular(2025);
    expect(r.impuesto).toBe("0.00");
    expect(r.resultado).toBe("-1200.00");
  });

  it.each([
    [2026, 6, "700.00"], // de junio a diciembre
    [2026, 12, "100.00"],
    [2023, 6, "500.00"], // de enero a mayo
    [2023, 1, "0.00"],
    [2022, 6, "0.00"],
  ])("nacido en %i, mes %i: %s", (ano, mesNacimiento, deduccion) => {
    expect(calcular(ano, { mesNacimiento }).maternidad?.deduccion).toBe(deduccion);
  });

  it("lo cobrado por adelantado se descuenta, y lo cobrado de más se devuelve", () => {
    expect(calcular(2025, { anticipado: "1200" }).resultado).toBe("0.00");
    const deMas = calcular(2023, { anticipado: "1200" });
    expect(deMas.resultado).toBe("700.00");
    expect(deMas.pasos.find((p) => p.id === "maternidad")?.nombre).toContain("de más");
  });

  it("un alta posterior al tercer cumpleaños no da derecho a nada", () => {
    const datos = { altaPosterior: 7, guarderia: { meses: 0, gasto: "500" } };
    expect(calcular(2023, datos).maternidad).toMatchObject({ deduccion: "0.00", guarderia: "0.00" });
  });

  it("no admite más meses de guardería que con derecho", () => {
    expect(() => calcular(2023, { guarderia: { meses: 9, gasto: "900" } })).toThrow(/8/);
  });
});

describe("la deducción catalana por varios pagadores", () => {
  const calcular = (id: string, grande: string, pequeno: string) => {
    const datos: DatosRenta = {
      nacimiento: 1985,
      hijos: [],
      pagadores: [pagador(grande, "1000"), pagador(pequeno)],
    };
    const r = calcularRenta(datos, estado2026, comunidad2026(id));
    return { r, reparto: calcularReparto(datos, r, cotizacion2026) };
  };

  it("iguala la parte de la comunidad con la del Estado, y el reparto cuadra", () => {
    const { r, reparto } = calcular("cataluna", "18000", "4000");
    expect(Number(r.deduccionComunidad)).toBeGreaterThan(0);
    expect(r.cuotaLiquidaAutonomica).toBe(r.cuotaEstatal);
    const suma = reparto.partes.reduce((t, p) => t + Math.round(Number(p.importe) * 100), 0);
    expect(suma).toBe(Math.round(Number(reparto.total) * 100));
  });

  it.each([
    ["18000", "4000.01"], // pasa de 22.000: declararía igual con un pagador
    ["20500", "1500"], // los pequeños no pasan de 1.500
  ])("no se aplica con %s y %s", (grande, pequeno) => {
    expect(calcular("cataluna", grande, pequeno).r.deduccionComunidad).toBe("0.00");
  });

  it("no existe en las demás comunidades", () => {
    const { r } = calcular("asturias", "18000", "4000");
    expect(r.deduccionComunidad).toBe("0.00");
    expect(r.pasos.some((p) => p.id === "deduccion-comunidad")).toBe(false);
  });
});

describe("la maternidad en el formulario", () => {
  const leer = (nacimiento: string, m: Partial<MaternidadEscrita>) =>
    leerFormulario(
      {
        ...FORMULARIO_VACIO,
        comunidad: "madrid",
        nacimiento: "1990",
        hijos: [
          { clave: 0, nacimiento, reparto: "mitad", maternidad: { ...MATERNIDAD_VACIA, aplica: true, ...m } },
        ],
        pagadores: [{ ...pagadorVacio(0), dinerario: "20000", seguridadSocial: "1300", retencion: "0" }],
      },
      estado2026,
    );
  const errores = (nacimiento: string, m: Partial<MaternidadEscrita>) => {
    const leido = leer(nacimiento, m);
    return "errores" in leido ? Object.keys(leido.errores) : [];
  };

  it("pasa los datos al motor", () => {
    const leido = leer("2024", { mesNacimiento: "3", mesesGuarderia: "10", gastoGuarderia: "2.500" });
    expect("datos" in leido && leido.datos.hijos[0]?.maternidad).toEqual({
      mesNacimiento: 3,
      altaPosterior: null,
      anticipado: "0",
      guarderia: { meses: 10, gasto: "2500" },
    });
  });

  it("no la tiene en cuenta si el hijo es mayor o no se marcó", () => {
    expect(errores("2015", {})).toEqual([]);
    expect(errores("2024", { aplica: false })).toEqual([]);
  });

  it("señala el campo con el error", () => {
    expect(errores("2024", {})).toEqual([idMaternidad(0, "mesNacimiento")]);
    expect(errores("2026", { mesNacimiento: "6", altaPosterior: "3" })).toEqual([idMaternidad(0, "altaPosterior")]);
    expect(errores("2024", { mesNacimiento: "6", anticipado: "12000" })).toEqual([idMaternidad(0, "anticipado")]);
    expect(errores("2023", { mesNacimiento: "6", mesesGuarderia: "9", gastoGuarderia: "900" })).toEqual([
      idMaternidad(0, "mesesGuarderia"),
    ]);
    expect(errores("2024", { mesNacimiento: "6", mesesGuarderia: "9" })).toEqual([idMaternidad(0, "gastoGuarderia")]);
  });
});
