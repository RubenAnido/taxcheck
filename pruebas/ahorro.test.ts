import { describe, expect, it } from "vitest";
import { AHORRO_VACIO, FORMULARIO_VACIO, idAhorro, leerFormulario, pagadorVacio, type AhorroEscrito } from "@/entrada/renta";
import { calcularAlquiler } from "@/motor/alquiler";
import { calcularRenta, type DatosAhorro, type DatosRenta } from "@/motor/renta";
import { calcularReparto } from "@/motor/reparto";
import { comunidades2025 } from "@/valores/2025/comunidades";
import { estado2025 } from "@/valores/2025/estado";
import { alquiler2026 } from "@/valores/2026/alquiler";
import { comunidad2026, comunidades2026 } from "@/valores/2026/comunidades";
import { cotizacion2026 } from "@/valores/2026/cotizacion";
import { estado2026 } from "@/valores/2026/estado";
import contraste from "./casos/renta-2025-ahorro.json";

describe(`intereses, dividendos y ventas coinciden con ${contraste.origen}`, () => {
  it.each(contraste.casos)("$id", (caso) => {
    const comunidad = comunidades2025.find((c) => c.id === caso.comunidad)!;
    const r = calcularRenta(caso.datos as DatosRenta, estado2025, comunidad);
    expect({
      baseGeneral: r.baseLiquidable,
      baseAhorro: r.ahorro?.base,
      minimoEstatal: r.minimoEstatal,
      minimoAutonomico: r.minimoAutonomico,
      "0545": r.cuotaEstatal,
      "0546": r.cuotaAutonomica,
      "0414": r.deduccionSalarioMinimo,
      "0595": r.impuesto,
      retenciones: r.pagosACuenta,
      resultado: r.resultado,
    }).toEqual(caso.simulador);
  });
});

const datos = (sueldo: string, ahorro: Partial<DatosAhorro> | null, otroPagador?: string): DatosRenta => ({
  nacimiento: 1985,
  hijos: [],
  pagadores: [sueldo, ...(otroPagador ? [otroPagador] : [])].map((dinerario) => ({
    tipo: "empresa" as const,
    dinerario,
    seguridadSocial: (Number(dinerario) * 0.065).toFixed(2),
    retencion: "0",
    especie: "0",
    ingresoACuenta: "0",
    ingresoACuentaRepercutido: "0",
  })),
  ahorro: ahorro && { intereses: "0", dividendos: "0", gastos: "0", retencion: "0", ...ahorro },
});
const calcular = (id: string, ...d: Parameters<typeof datos>) =>
  calcularRenta(datos(...d), estado2026, comunidad2026(id));

describe("los ahorros en 2026", () => {
  it("escribir ceros da lo mismo que no escribir nada", () => {
    expect(calcular("madrid", "30000", {})).toEqual(calcular("madrid", "30000", null));
  });

  it("obligan a declarar desde 1.600,01 €, contados sin restar gastos", () => {
    expect(calcular("madrid", "15000", { intereses: "1600" }).obligacion.obligado).toBe(false);
    const r = calcular("madrid", "15000", { intereses: "1600.01", gastos: "100" });
    expect(r.obligacion.obligado).toBe(true);
    expect(r.obligacion.motivo).toContain("no lo superas");
    expect(r.obligacion.motivo).toContain("superas su límite");
  });

  it("quitan la deducción catalana si ya obligan a declarar", () => {
    const deduccion = (intereses: string) =>
      Number(calcular("cataluna", "18000", { intereses }, "3500").deduccionComunidad);
    expect(deduccion("1600")).toBeGreaterThan(0);
    expect(deduccion("1601")).toBe(0);
  });

  it("cuentan para el límite de la deducción por alquiler", () => {
    const alquiler = (intereses: string) =>
      calcularAlquiler(
        { anual: "9000", desdeVigor: "2000", otraVivienda: false },
        calcular("madrid", "34000", { intereses }),
        alquiler2026,
      ).escenarios;
    expect(alquiler("1000")).toHaveLength(2);
    expect(alquiler("4000")).toEqual([]);
  });

  it("no admite más gastos que ingresos", () => {
    expect(() => calcular("madrid", "30000", { intereses: "10", gastos: "11" })).toThrow(/gastos/);
  });
});

describe.each(comunidades2026.map((c) => c.id))("en %s", (id) => {
  it.each(["9000", "16000", "19000", "35000"])(
    "con %s € de sueldo, ganar más intereses no deja menos dinero y el reparto cuadra",
    (sueldo) => {
      const caidas: number[] = [];
      let anterior = -Infinity;
      for (let intereses = 100; intereses <= 12_000; intereses += 100) {
        const d = datos(sueldo, { intereses: String(intereses), gastos: "20" });
        const r = calcularRenta(d, estado2026, comunidad2026(id));
        const reparto = calcularReparto(d, r, cotizacion2026);
        const suma = reparto.partes.reduce((t, p) => t + Math.round(Number(p.importe) * 100), 0);
        expect(suma).toBe(Math.round(Number(reparto.total) * 100));
        const queda = Number(r.rendimientoPrevio) + intereses - 20 - Number(r.impuesto);
        if (queda < anterior) caidas.push(intereses);
        anterior = queda;
      }
      // Al pasar de 6.500 € netos se pierden de golpe las ayudas a sueldos bajos.
      expect(caidas).toEqual(sueldo === "35000" ? [] : [6600]);
    },
  );
});

describe("los ahorros en el formulario", () => {
  const leer = (ahorro: Partial<AhorroEscrito>) =>
    leerFormulario(
      {
        ...FORMULARIO_VACIO,
        comunidad: "madrid",
        nacimiento: "1985",
        pagadores: [{ ...pagadorVacio(0), dinerario: "30000", seguridadSocial: "1950", retencion: "0" }],
        ahorro: { ...AHORRO_VACIO, ...ahorro },
      },
      estado2026,
    );
  const errores = (ahorro: Partial<AhorroEscrito>) => {
    const leido = leer(ahorro);
    return "errores" in leido ? Object.keys(leido.errores) : [];
  };

  it("pasa los datos al motor, y vacío o a cero no cuenta", () => {
    const leido = leer({ dividendos: "1.200,50", retencion: "228,10" });
    expect("datos" in leido && leido.datos.ahorro).toEqual({
      intereses: "0", dividendos: "1200.50", gastos: "0", retencion: "228.10",
    });
    for (const vacio of [{}, { intereses: "0", retencion: "0" }]) {
      const l = leer(vacio);
      expect("datos" in l && l.datos.ahorro).toBeNull();
    }
  });

  it.each<[Partial<AhorroEscrito>, keyof AhorroEscrito]>([
    [{ intereses: "100" }, "retencion"],
    [{ intereses: "cien", retencion: "0" }, "intereses"],
    [{ retencion: "19" }, "intereses"],
    [{ intereses: "100", gastos: "101", retencion: "19" }, "gastos"],
    [{ intereses: "100", retencion: "101" }, "retencion"],
  ])("%o señala el campo", (ahorro, campo) => {
    expect(errores(ahorro)).toEqual([idAhorro(campo)]);
  });
});
