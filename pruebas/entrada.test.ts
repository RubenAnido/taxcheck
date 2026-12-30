import { describe, expect, it } from "vitest";
import {
  FORMULARIO_VACIO,
  leerFormulario,
  leerImporteEscrito,
  type Formulario,
} from "@/entrada/renta";

describe("importes escritos a mano", () => {
  it.each([
    ["30000", "30000"],
    ["30.000", "30000"],
    ["30.000,50", "30000.50"],
    ["1.234.567,8", "1234567.8"],
    ["30000,5", "30000.5"],
    ["30000.50", "30000.50"],
    [" 30 000 € ", "30000"],
    ["0", "0"],
  ])("«%s» es %s", (escrito, esperado) => {
    expect(leerImporteEscrito(escrito)).toBe(esperado);
  });

  it.each(["", "abc", "-5", "1,234.56", "30.00.0", "1,234", "1e5", "12345678901"])(
    "«%s» no se entiende",
    (escrito) => expect(leerImporteEscrito(escrito)).toBeNull(),
  );
});

describe("formulario", () => {
  const bueno: Formulario = {
    ...FORMULARIO_VACIO,
    nacimiento: "1985",
    dinerario: "30.000",
    seguridadSocial: "1.944",
    retencion: "4.900,10",
  };
  const errores = (cambios: Partial<Formulario>) => {
    const leido = leerFormulario({ ...bueno, ...cambios }, 2025);
    return "errores" in leido ? Object.keys(leido.errores) : [];
  };

  it("pasa los datos al motor; la especie vacía es cero", () => {
    expect(leerFormulario(bueno, 2025)).toEqual({
      datos: {
        nacimiento: 1985,
        pagador: {
          dinerario: "30000",
          seguridadSocial: "1944",
          retencion: "4900.10",
          especie: "0",
          ingresoACuenta: "0",
          ingresoACuentaRepercutido: "0",
        },
      },
    });
  });

  it("señala cada campo que falta", () => {
    const leido = leerFormulario(FORMULARIO_VACIO, 2025);
    expect("errores" in leido && Object.keys(leido.errores)).toEqual([
      "nacimiento",
      "dinerario",
      "retencion",
      "seguridadSocial",
    ]);
  });

  it("detecta datos imposibles antes de llegar al motor", () => {
    expect(errores({ nacimiento: "2020" })).toEqual(["nacimiento"]);
    expect(errores({ dinerario: "0" })).toContain("dinerario");
    expect(errores({ seguridadSocial: "30.000,01" })).toEqual(["seguridadSocial"]);
    expect(errores({ retencion: "30.001" })).toEqual(["retencion"]);
    expect(errores({ ingresoACuentaRepercutido: "1" })).toEqual(["ingresoACuentaRepercutido"]);
  });
});
