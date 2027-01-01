import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosHijo, type DatosRenta, type ResultadoRenta } from "@/motor/renta";
import { comunidades2025 } from "@/valores/2025/comunidades";
import { estado2025 } from "@/valores/2025/estado";
import { comunidad2026, comunidades2026 } from "@/valores/2026/comunidades";
import { estado2026 } from "@/valores/2026/estado";
import contraste from "./casos/renta-2025-conjunta.json";

const casillas = (r: ResultadoRenta) => ({
  baseGeneral: r.baseLiquidable,
  baseAhorro: r.ahorro?.base ?? "0.00",
  minimoEstatal: r.minimoEstatal,
  minimoAutonomico: r.minimoAutonomico,
  "0545": r.cuotaEstatal,
  "0546": r.cuotaAutonomica,
  deduccionComunidad: r.deduccionComunidad,
  "0414": r.deduccionSalarioMinimo,
  "0595": r.impuesto,
  retenciones: r.pagosACuenta,
  resultado: r.resultado,
});
const de2025 = (id: string) => comunidades2025.find((c) => c.id === id)!;

/** Una columna por persona. Quien no cobró sueldo ni paro aún no se calcula. */
const individuales = contraste.casos.flatMap((caso) =>
  caso.personas.flatMap((datos, i) =>
    datos.pagadores.length === 0
      ? []
      : [
          {
            id: `${caso.id}, persona ${i + 1}`,
            comunidad: caso.comunidad,
            datos: datos as DatosRenta,
            simulador: caso.simulador.individual[i],
          },
        ],
  ),
);

describe(`las declaraciones por separado coinciden con ${contraste.origen}`, () => {
  it.each(individuales)("$id", ({ comunidad: id, datos, simulador }) => {
    expect(casillas(calcularRenta(datos, estado2025, de2025(id)))).toEqual(simulador);
  });
});

describe(`una persona sola con sus hijos coincide con ${contraste.origen}`, () => {
  it.each(contraste.casos.filter((c) => c.unidad === "hijos"))("$id", (caso) => {
    const datos = {
      ...caso.personas[0]!,
      hijos: caso.hijosEnConjunta,
      conjunta: { conOtroProgenitor: false },
    } as DatosRenta;
    expect(casillas(calcularRenta(datos, estado2025, de2025(caso.comunidad)))).toEqual(
      caso.simulador.conjunta,
    );
  });
});

describe("declarar con los hijos en 2026", () => {
  const hijo = (nacimiento: number): DatosHijo => ({ nacimiento, reparto: "entero" });
  const datos = (sueldo: number, resto: Partial<DatosRenta> = {}): DatosRenta => ({
    nacimiento: 1985,
    hijos: [hijo(2016)],
    pagadores: [
      {
        tipo: "empresa",
        dinerario: sueldo.toFixed(2),
        seguridadSocial: (sueldo * 0.065).toFixed(2),
        retencion: "0",
        especie: "0",
        ingresoACuenta: "0",
        ingresoACuentaRepercutido: "0",
      },
    ],
    ...resto,
  });
  const calcular = (d: DatosRenta, id = "madrid") => calcularRenta(d, estado2026, comunidad2026(id));
  const sola = { conjunta: { conOtroProgenitor: false } };
  const conviviendo = { conjunta: { conOtroProgenitor: true } };

  it("sin la rebaja da lo mismo que por separado, y se explica por qué", () => {
    const r = calcular(datos(30000, conviviendo));
    expect(r.impuesto).toBe(calcular(datos(30000)).impuesto);
    expect(r.rebajaConjunta).toBe("0.00");
    expect(r.pasos.find((p) => p.id === "rebaja-conjunta")!.motivo).toContain("No se aplica");
  });

  it("la rebaja no pasa de lo que tributa", () => {
    const r = calcular(datos(5000, sola));
    expect(r.baseLiquidable).toBe("0.00");
    expect(Number(r.rebajaConjunta)).toBeLessThan(2150);
    expect(r.pasos.find((p) => p.id === "rebaja-conjunta")!.motivo).toContain("no puede restar más");
  });

  it("hace falta un hijo menor de 18, aunque los mayores cuentan para el mínimo", () => {
    expect(() => calcular(datos(30000, { ...sola, hijos: [hijo(2008)] }))).toThrow(RangeError);
    expect(() => calcular(datos(30000, { ...sola, hijos: [] }))).toThrow(RangeError);
    const r = calcular(datos(30000, { ...sola, hijos: [hijo(2009), hijo(2005)] }));
    expect(r.minimoEstatal).toBe("10650.00");
  });

  it("lo que ahorran los hijos no incluye la rebaja", () => {
    const r = calcular(datos(30000, sola));
    expect(r.ahorroHijos!.minimoEstado).toBe("2400.00");
    const suma = Number(r.ahorroHijos!.ahorroEstado) + Number(r.ahorroHijos!.ahorroComunidad);
    expect(suma).toBeCloseTo(Number(r.ahorroHijos!.ahorro) + Number(r.ahorroHijos!.deduccionPerdida), 2);
  });

  it("por separado no aparece el paso", () => {
    expect(calcular(datos(30000)).pasos.some((p) => p.id === "rebaja-conjunta")).toBe(false);
  });

  it.each(comunidades2026.map((c) => c.id))("nunca se paga más que por separado en %s", (id) => {
    for (let sueldo = 0; sueldo <= 120_000; sueldo += 1500) {
      const ahorro = { intereses: "3000", dividendos: "0", gastos: "0", retencion: "570" };
      const separado = Number(calcular(datos(sueldo, { ahorro }), id).impuesto);
      expect(Number(calcular(datos(sueldo, { ahorro, ...sola }), id).impuesto)).toBeLessThanOrEqual(separado);
    }
  });
});
