import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosHijo } from "@/motor/renta";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";

const calcular = (hijos: DatosHijo[], dinerario = "30000", seguridadSocial = "1950") =>
  calcularRenta(
    {
      nacimiento: 1985,
      hijos,
      pagadores: [
        {
          tipo: "empresa",
          dinerario,
          seguridadSocial,
          retencion: "4000",
          especie: "0",
          ingresoACuenta: "0",
          ingresoACuentaRepercutido: "0",
        },
      ],
    },
    estado2026,
    madrid2026,
  );
const hijo = (nacimiento: number, reparto: DatosHijo["reparto"] = "entero") => ({
  nacimiento,
  reparto,
});

describe("mínimo por hijos en 2026", () => {
  it.each([
    [[hijo(2010)], "2400.00", "2575.85"],
    [[hijo(2010, "mitad")], "1200.00", "1287.93"],
    // Menor de 3 años el 31 de diciembre: nacido en 2024 o después.
    [[hijo(2024)], "5200.00", "5581.01"],
    [[hijo(2023)], "2400.00", "2575.85"],
    [[hijo(2002)], "2400.00", "2575.85"],
    [[2008, 2010, 2012, 2014, 2016].map((a) => hijo(a)), "18100.00", "19773.68"],
  ])("%j", (hijos, minimoEstado, minimoComunidad) => {
    expect(calcular(hijos).ahorroHijos).toMatchObject({ minimoEstado, minimoComunidad });
  });

  it("el orden lo marca la edad, no cómo se escriben", () => {
    const a = calcular([hijo(2010), hijo(2015, "mitad")]);
    const b = calcular([hijo(2015, "mitad"), hijo(2010)]);
    expect(b).toEqual(a);
    expect(a.ahorroHijos?.minimoEstado).toBe("3750.00"); // 2.400 + 2.700 / 2
  });

  it.each([2001, 2027])("no acepta un hijo nacido en %i", (nacimiento) => {
    expect(() => calcular([hijo(nacimiento)])).toThrow(RangeError);
  });
});

describe("lo que ahorran los hijos", () => {
  it("es la diferencia entre el impuesto con y sin ellos", () => {
    const con = calcular([hijo(2010), hijo(2024)]);
    const sin = calcular([]);
    expect(sin.ahorroHijos).toBeNull();
    const { ahorro, ahorroEstado, ahorroComunidad } = con.ahorroHijos!;
    expect(Number(ahorro)).toBeCloseTo(Number(sin.impuesto) - Number(con.impuesto), 2);
    expect(Number(ahorro)).toBeCloseTo(Number(ahorroEstado) + Number(ahorroComunidad), 2);
  });

  it("nunca es negativo ni deja el impuesto por debajo de cero", () => {
    for (let bruto = 0; bruto <= 60_000; bruto += 500) {
      const r = calcular([hijo(2008), hijo(2012), hijo(2025)], String(bruto), "0");
      expect(Number(r.ahorroHijos!.ahorro), `con ${bruto} €`).toBeGreaterThanOrEqual(0);
      expect(Number(r.impuesto), `con ${bruto} €`).toBeGreaterThanOrEqual(0);
    }
  });

  it("descuenta la deducción por salario mínimo que deja de caber", () => {
    const a = calcular([hijo(2010)], "17500", "1137.5").ahorroHijos!;
    expect(Number(a.deduccionPerdida)).toBeGreaterThan(0);
    expect(Number(a.ahorro)).toBeCloseTo(
      Number(a.ahorroEstado) + Number(a.ahorroComunidad) - Number(a.deduccionPerdida),
      2,
    );
  });

  it("el total es la suma de lo que se ve por cada hijo", () => {
    const a = calcular([hijo(2017, "mitad"), hijo(2025, "mitad")]).ahorroHijos!;
    const suma = a.hijos.reduce((t, h) => t + Number(h.comunidad), 0);
    expect(suma).toBeCloseTo(Number(a.minimoComunidad), 5);
  });

  it("a medias, entre los dos progenitores suman el mínimo entero", () => {
    const mitad = Number(calcular([hijo(2010, "mitad")]).ahorroHijos!.minimoEstado);
    expect(mitad * 2).toBe(2400);
  });
});
