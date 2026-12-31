import { describe, expect, it } from "vitest";
import {
  AHORRO_VACIO, VENTAS_VACIAS,
  ALQUILER_VACIO,
  FORMULARIO_VACIO,
  MATERNIDAD_VACIA,
  leerFormulario,
  leerImporteEscrito,
  idCampo,
  idHijo,
  pagadorVacio,
  type PagadorEscrito,
} from "@/entrada/renta";

import { estado2026 } from "@/valores/2026/estado";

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
  const empresa: PagadorEscrito = {
    ...pagadorVacio(0),
    dinerario: "30.000",
    seguridadSocial: "1.944",
    retencion: "4.900,10",
  };
  const leer = (nacimiento: string, ...pagadores: PagadorEscrito[]) =>
    leerFormulario({ comunidad: "madrid", nacimiento, hijos: [], pagadores, ahorro: AHORRO_VACIO, ventas: VENTAS_VACIAS, alquiler: ALQUILER_VACIO }, estado2026);
  const errores = (cambios: Partial<PagadorEscrito>) => {
    const leido = leer("1985", { ...empresa, ...cambios });
    return "errores" in leido ? Object.keys(leido.errores) : [];
  };

  it("pasa los datos al motor; la especie vacía es cero", () => {
    expect(leer("1985", empresa)).toEqual({
      comunidad: "madrid",
      datos: {
        nacimiento: 1985,
        ahorro: null,
        ventas: null,
        hijos: [],
        pagadores: [
          {
            tipo: "empresa",
            dinerario: "30000",
            seguridadSocial: "1944",
            retencion: "4900.10",
            especie: "0",
            ingresoACuenta: "0",
            ingresoACuentaRepercutido: "0",
          },
        ],
      },
      alquiler: null,
    });
  });

  it("señala cada campo que falta", () => {
    const leido = leerFormulario(FORMULARIO_VACIO, estado2026);
    expect("errores" in leido && Object.keys(leido.errores)).toEqual([
      "comunidad",
      "nacimiento",
      idCampo(0, "dinerario"),
      idCampo(0, "seguridadSocial"),
      idCampo(0, "retencion"),
    ]);
  });

  it("señala el pagador que tiene el error", () => {
    const leido = leer("1985", empresa, { ...empresa, clave: 7, retencion: "x" });
    expect("errores" in leido && Object.keys(leido.errores)).toEqual([idCampo(7, "retencion")]);
  });

  it("detecta datos imposibles antes de llegar al motor", () => {
    expect("errores" in leer("2020", empresa)).toBe(true);
    expect(errores({ dinerario: "0" })).toContain(idCampo(0, "dinerario"));
    expect(errores({ seguridadSocial: "30.000,01" })).toEqual([idCampo(0, "seguridadSocial")]);
    expect(errores({ retencion: "30.001" })).toEqual([idCampo(0, "retencion")]);
    expect(errores({ ingresoACuentaRepercutido: "1" })).toEqual([
      idCampo(0, "ingresoACuentaRepercutido"),
    ]);
  });

  it("comprueba la edad de los hijos", () => {
    const con = (nacimiento: string) => {
      const hijos = [{ clave: 3, nacimiento, reparto: "mitad" as const, maternidad: MATERNIDAD_VACIA }];
      return leerFormulario({ comunidad: "madrid", nacimiento: "1975", hijos, pagadores: [empresa], ahorro: AHORRO_VACIO, ventas: VENTAS_VACIAS, alquiler: ALQUILER_VACIO }, estado2026);
    };
    for (const malo of ["", "15", "2027", "2001"]) {
      const leido = con(malo);
      expect("errores" in leido && Object.keys(leido.errores), malo).toEqual([idHijo(3)]);
    }
    expect("datos" in con("2002") && "datos" in con("2026")).toBe(true);
  });

  it("si se cambia a paro, la especie que quedó escrita no cuenta", () => {
    const leido = leer("1985", { ...empresa, tipo: "paro", especie: "500" });
    expect("datos" in leido && leido.datos.pagadores[0]?.especie).toBe("0");
  });
});
