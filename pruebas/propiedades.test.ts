import { describe, expect, it } from "vitest";
import { calcularRenta, type DatosRenta } from "@/motor/renta";
import { calcularReparto } from "@/motor/reparto";
import { comunidades2026 } from "@/valores/2026/comunidades";
import { cotizacion2026 } from "@/valores/2026/cotizacion";
import { estado2026 } from "@/valores/2026/estado";

const cents = (x: string) => Math.round(Number(x) * 100);
const datos = (...brutos: number[]): DatosRenta => ({
  nacimiento: 1985,
  hijos: [{ nacimiento: 2015, reparto: "mitad" }],
  pagadores: brutos.map((bruto) => ({
    tipo: "empresa",
    dinerario: bruto.toFixed(2),
    seguridadSocial: (bruto * 0.065).toFixed(2),
    retencion: "0",
    especie: "0",
    ingresoACuenta: "0",
    ingresoACuentaRepercutido: "0",
  })),
});

/** Los importes en que cobrar un poco más deja menos dinero, y cuánto menos. */
function caidas(brutos: number[], reparto: (bruto: number) => number[], id: string) {
  const comunidad = comunidades2026.find((c) => c.id === id)!;
  let anterior = -Infinity;
  const encontradas: { bruto: number; menos: number }[] = [];
  for (const bruto of brutos) {
    const d = datos(...reparto(bruto));
    const r = calcularRenta(d, estado2026, comunidad);
    const partes = calcularReparto(d, r, cotizacion2026);
    const suma = partes.partes.reduce((t, p) => t + cents(p.importe), 0);
    if (suma !== cents(partes.total)) throw new Error(`El reparto no cuadra con ${bruto} €`);
    const queda = cents(r.rendimientoPrevio) - cents(r.impuesto);
    if (queda < anterior) encontradas.push({ bruto, menos: (anterior - queda) / 100 });
    anterior = queda;
  }
  return encontradas;
}

const entre = (desde: number, maximo: number, paso: number) =>
  Array.from({ length: (maximo - desde) / paso }, (_, i) => desde + (i + 1) * paso);

describe.each(comunidades2026.map((c) => c.id))("en %s", (id) => {
  it("cobrar más de una empresa no deja menos dinero y el reparto cuadra", () => {
    expect(caidas(entre(0, 130_000, 1000), (b) => [b], id)).toEqual([]);
  });

  it("tampoco con dos empresas, salvo el salto legal de Cataluña", () => {
    const vistas = caidas(entre(14_000, 30_000, 20), (b) => [b * 0.7, b * 0.3], id);
    // Al pasar de 22.000 € se pierde de golpe la deducción por varios pagadores.
    expect(vistas.map((c) => c.bruto)).toEqual(id === "cataluna" ? [22_020] : []);
    for (const { menos } of vistas) expect(menos).toBeLessThan(35);
  });
});
