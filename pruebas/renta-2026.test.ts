import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosRenta } from "@/motor/renta";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";
import contraste from "./casos/renta-2026-madrid.json";

const calcular = (dinerario: string, seguridadSocial: string) =>
  calcularRenta(
    {
      nacimiento: 1985,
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

// Aún no hay simulador oficial de 2026. Estos casos se repetirán con él.
describe(`coincide con ${contraste.origen}`, () => {
  it.each(contraste.casos)("$id", ({ datos, esperado }) => {
    expect(calcularRenta(datos as DatosRenta, estado2026, madrid2026)).toMatchObject(esperado);
  });
});

it("quien cobra el salario mínimo no paga IRPF", () => {
  expect(calcular("17094", "1111.11").impuesto).toBe("0.00");
});

it("ganar más no deja menos dinero", () => {
  let anterior = -Infinity;
  for (let bruto = 0; bruto <= 90_000; bruto += 50) {
    const cotizado = (bruto * 0.065).toFixed(2);
    const queda = bruto - Number(cotizado) - Number(calcular(String(bruto), cotizado).impuesto);
    expect(queda, `con ${bruto} €`).toBeGreaterThanOrEqual(anterior);
    anterior = queda;
  }
});

it("avisa de que no hay simulador oficial con el que comparar", () => {
  expect(calcular("30000", "1950").haySimuladorOficial).toBe(false);
});
