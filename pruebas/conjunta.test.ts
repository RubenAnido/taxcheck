import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosRenta } from "@/motor/renta";
import { comunidades2025 } from "@/valores/2025/comunidades";
import { estado2025 } from "@/valores/2025/estado";
import contraste from "./casos/renta-2025-conjunta.json";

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
    const r = calcularRenta(datos, estado2025, comunidades2025.find((c) => c.id === id)!);
    expect({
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
    }).toEqual(simulador);
  });
});
