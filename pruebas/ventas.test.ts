import { describe, expect, it } from "vitest";
import { FORMULARIO_VACIO, idVentas, leerFormulario, pagadorVacio, VENTAS_VACIAS, type VentasEscritas } from "@/entrada/renta";
import { calcularRenta, type DatosRenta, type DatosVentas } from "@/motor/renta";
import { calcularReparto } from "@/motor/reparto";
import { comunidad2026, comunidades2026 } from "@/valores/2026/comunidades";
import { cotizacion2026 } from "@/valores/2026/cotizacion";
import { estado2026 } from "@/valores/2026/estado";

const NADA: DatosVentas = {
  gananciasFondos: "0", gananciasOtras: "0", perdidas: "0", perdidasAnteriores: "0", retencion: "0",
};
const datos = (sueldo: string, ventas: Partial<DatosVentas> | null, intereses = "0"): DatosRenta => ({
  nacimiento: 1985,
  hijos: [],
  pagadores: [
    {
      tipo: "empresa",
      dinerario: sueldo,
      seguridadSocial: "0",
      retencion: "0",
      especie: "0",
      ingresoACuenta: "0",
      ingresoACuentaRepercutido: "0",
    },
  ],
  ahorro: { intereses, dividendos: "0", gastos: "0", retencion: "0" },
  ventas: ventas && { ...NADA, ...ventas },
});
const calcular = (...d: Parameters<typeof datos>) =>
  calcularRenta(datos(...d), estado2026, comunidad2026("madrid"));

describe("las ventas en 2026", () => {
  it("escribir ceros da lo mismo que no escribir nada", () => {
    expect(calcular("30000", {})).toEqual(calcular("30000", null));
  });

  it("fondos, acciones y criptomonedas pagan lo mismo", () => {
    const { impuesto } = calcular("30000", { gananciasFondos: "3000" });
    expect(calcular("30000", { gananciasOtras: "3000" }).impuesto).toBe(impuesto);
  });

  it("lo que no se puede restar queda pendiente, separado por años", () => {
    // 25 % de 4.000 = 1.000: primero las de este año y luego las anteriores.
    const r = calcular("30000", { perdidas: "600", perdidasAnteriores: "5000" }, "4000");
    expect(r.ahorro).toMatchObject({
      base: "3000.00", pendienteDelAno: "0.00", pendienteAnterior: "4600.00",
    });
    expect(calcular("30000", { perdidas: "500" }).ahorro).toMatchObject({
      base: "0.00", impuesto: "0.00", pendienteDelAno: "500.00",
    });
  });

  it.each<[string, Partial<DatosVentas>, string, boolean]>([
    ["15000", { gananciasFondos: "1600" }, "0", false],
    ["15000", { gananciasFondos: "1000" }, "601", true], // se suman a los intereses
    ["15000", { gananciasOtras: "1" }, "0", true], // no llevan retención
    ["15000", { perdidas: "1" }, "0", true],
    ["15000", { perdidasAnteriores: "900" }, "0", false],
    ["800", { gananciasOtras: "200", perdidas: "499.99" }, "0", false],
    ["800", { gananciasOtras: "200.01" }, "0", true],
    ["800", { perdidas: "500" }, "0", true],
  ])("con %s € de sueldo y %o, declarar", (sueldo, ventas, intereses, obligado) => {
    expect(calcular(sueldo, ventas, intereses).obligacion.obligado).toBe(obligado);
  });
});

describe.each(comunidades2026.map((c) => c.id))("en %s", (id) => {
  it("ganar más al vender no deja menos dinero, perder más no sale a cuenta y el reparto cuadra", () => {
    for (const sueldo of ["9000", "35000"]) {
      let anterior = -Infinity;
      // De perder 6.000 a ganar 6.000, con 400 € de intereses.
      for (let saldo = -6000; saldo <= 6000; saldo += 200) {
        const ventas = saldo < 0 ? { perdidas: String(-saldo) } : { gananciasOtras: String(saldo) };
        const d = datos(sueldo, { ...ventas, perdidasAnteriores: "700" }, "400");
        const r = calcularRenta(d, estado2026, comunidad2026(id));
        const reparto = calcularReparto(d, r, cotizacion2026);
        const suma = reparto.partes.reduce((t, p) => t + Math.round(Number(p.importe) * 100), 0);
        expect(suma).toBe(Math.round(Number(reparto.total) * 100));
        const queda = Number(r.rendimientoPrevio) + 400 + saldo - Number(r.impuesto);
        expect(queda, `${sueldo} € y ${saldo} €`).toBeGreaterThan(anterior);
        anterior = queda;
      }
    }
  });
});

describe("las ventas en el formulario", () => {
  const leer = (ventas: Partial<VentasEscritas>) =>
    leerFormulario(
      {
        ...FORMULARIO_VACIO,
        comunidad: "madrid",
        nacimiento: "1985",
        pagadores: [{ ...pagadorVacio(0), dinerario: "30000", seguridadSocial: "1950", retencion: "0" }],
        ventas: { ...VENTAS_VACIAS, ...ventas },
      },
      estado2026,
    );

  it("pasa los datos al motor, y vacío o a cero no cuenta", () => {
    const leido = leer({ gananciasFondos: "1.200,50", retencion: "228,10" });
    expect("datos" in leido && leido.datos.ventas).toEqual({
      ...NADA, gananciasFondos: "1200.50", retencion: "228.10",
    });
    for (const vacio of [{}, { perdidas: "0" }]) {
      const l = leer(vacio);
      expect("datos" in l && l.datos.ventas).toBeNull();
    }
  });

  it("no pide retención si no hubo fondos", () => {
    expect("datos" in leer({ gananciasOtras: "100", perdidas: "50" })).toBe(true);
  });

  it.each<[Partial<VentasEscritas>, keyof VentasEscritas]>([
    [{ gananciasFondos: "100" }, "retencion"],
    [{ gananciasFondos: "100", retencion: "101" }, "retencion"],
    [{ gananciasOtras: "100", retencion: "19" }, "retencion"],
    [{ perdidas: "-100" }, "perdidas"],
    [{ perdidasAnteriores: "mil" }, "perdidasAnteriores"],
  ])("%o señala el campo", (ventas, campo) => {
    const leido = leer(ventas);
    expect("errores" in leido && Object.keys(leido.errores)).toEqual([idVentas(campo)]);
  });
});
