import type { CSSProperties } from "react";
import { euros } from "@/motor/explicacion";
import type { ResultadoRenta } from "@/motor/renta";
import type { Cotizacion, Destino, Reparto as DatosReparto } from "@/motor/reparto";
import { Norma } from "./Norma";

// Colores comprobados para que se distingan también con daltonismo. El rayado
// marca lo estimado, así que tampoco eso depende del color.
const AMARILLO = "#f2a600";
const FONDO: Record<Destino, CSSProperties> = {
  persona: { background: "#257de0" },
  comunidad: { background: "#f47230" },
  estado: { background: "#00b894" },
  irpf: { background: "#ee7fac" },
  "seguridad-social": { background: AMARILLO },
  empresa: {
    background: `repeating-linear-gradient(135deg, ${AMARILLO} 0 5px, #fbdc94 5px 10px)`,
  },
};

const pct = (p: string) => `${p.replace(".", ",")} %`;
const celda = "py-2 pl-3 text-right tabular-nums";

function Muestra({ id }: { id: Destino }) {
  return (
    <span
      aria-hidden="true"
      className="mt-1 size-4 shrink-0 rounded-sm print:[print-color-adjust:exact] forced-colors:[forced-color-adjust:none]"
      style={FONDO[id]}
    />
  );
}

export function Reparto({ r, reparto }: { r: ResultadoRenta; reparto: DatosReparto }) {
  const { partes, desgloseIrpf, irpf, cotizacion } = reparto;
  const empresa = partes.find((p) => p.id === "empresa");
  const cobrado = `${euros(r.ingresosIntegros)} brutos${
    Number(reparto.ahorro) > 0
      ? ` por tu trabajo y ${euros(reparto.ahorro)} de tus ahorros${Number(r.ahorro?.gastos) === 0 ? "" : ", sin los gastos del banco"}`
      : ""
  }`;
  const nombres: Record<Destino, string> = {
    persona: "Para ti",
    comunidad: r.comunidad,
    estado: "Estado",
    irpf: "IRPF: comunidad y Estado",
    "seguridad-social": "Seguridad Social, tu parte",
    empresa: "Seguridad Social, la parte de la empresa",
  };
  return (
    <section aria-labelledby="reparto" className="mt-12">
      <h2 id="reparto" className="text-2xl font-bold">
        A dónde va cada euro
      </h2>
      <p className="mt-2">
        {empresa
          ? `Cobraste ${cobrado}. Además, la empresa cotizó por ti unos ${euros(empresa.importe)}, que no salen de tu sueldo. Así se reparte todo:`
          : `Cobraste ${cobrado}. Así se reparten:`}
      </p>

      <div aria-hidden="true" className="mt-5 flex h-7 gap-0.5">
        {partes
          .filter((p) => Number(p.importe) > 0)
          .map((p) => (
            <div
              key={p.id}
              title={`${nombres[p.id]}: ${euros(p.importe)} (${pct(p.porcentaje)})`}
              className="flex min-w-0 basis-0 items-center rounded-sm hover:brightness-110 print:[print-color-adjust:exact] forced-colors:[forced-color-adjust:none]"
              style={{ ...FONDO[p.id], flexGrow: Number(p.importe) }}
            >
              {Number(p.porcentaje) >= 15 && (
                <span className="px-1.5 text-sm font-semibold whitespace-nowrap text-stone-950">
                  <span className={p.exactitud === "estimado" ? "rounded-sm bg-[#fbdc94] px-0.5" : ""}>
                    {pct(p.porcentaje)}
                  </span>
                </span>
              )}
            </div>
          ))}
      </div>

      <table className="mt-4 w-full text-[0.95rem]">
        <thead>
          <tr className="border-b-2 border-stone-800 align-bottom">
            <th scope="col" className="py-2 text-left">Quién lo recibe</th>
            <th scope="col" className="py-2 pl-3 text-right">Importe</th>
            <th scope="col" className="py-2 pl-3 text-right">Parte</th>
          </tr>
        </thead>
        <tbody>
          {partes.map((p) => (
            <tr key={p.id} className="border-b border-stone-300 align-top">
              <th scope="row" className="py-2 text-left font-normal">
                <span className="flex gap-2">
                  <Muestra id={p.id} />
                  <span>
                    {nombres[p.id]}
                    {p.exactitud === "estimado" && <span className="text-stone-700"> (estimado)</span>}
                    {p.id === "irpf" && desgloseIrpf && (
                      <span className="block text-stone-700">
                        {euros(desgloseIrpf.comunidad)} de la comunidad + {euros(desgloseIrpf.estado)}{" "}
                        del Estado − {euros(desgloseIrpf.deduccion)} de la deducción ligada al salario
                        mínimo
                      </span>
                    )}
                    {p.id === "persona" && Number(reparto.especie) > 0 && (
                      <span className="block text-stone-700">
                        De ellos, {euros(reparto.especie)} en especie
                      </span>
                    )}
                  </span>
                </span>
              </th>
              <td className={celda}>{euros(p.importe)}</td>
              <td className={`${celda} whitespace-nowrap`}>{pct(p.porcentaje)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="font-bold">
          <tr className="align-top">
            <th scope="row" className="py-2 text-left">
              Total{reparto.estimado && <span className="font-normal text-stone-700"> (estimado)</span>}
            </th>
            <td className={celda}>{euros(reparto.total)}</td>
            <td className={celda}>100 %</td>
          </tr>
        </tfoot>
      </table>

      {irpf && (
        <p className="mt-4">
          <strong>
            De las dos partes de tu IRPF, el {pct(irpf.comunidad)} es de tu comunidad y el{" "}
            {pct(irpf.estado)} del Estado.
          </strong>{" "}
          No siempre es mitad y mitad, porque cada uno fija su escala y sus mínimos.
          {desgloseIrpf &&
            " La deducción ligada al salario mínimo se resta después, de la suma de las dos."}
        </p>
      )}
      {r.ahorro && Number(r.ahorro.perdida) > 0 && (
        <p className="mt-3">
          Los {euros(r.ahorro.perdida)} que perdiste al vender no están en la tabla: solo cuenta lo
          que entró.
        </p>
      )}
      {r.maternidad && Number(r.maternidad.ahorro) > 0 && (
        <p className="mt-3">
          Los {euros(r.maternidad.ahorro)} de maternidad no están en la tabla: es una ayuda que recibes
          aparte de lo que ganas.
        </p>
      )}
      <p className="mt-3">
        Lo que te retuvieron no va a uno u otro: es un único adelanto a Hacienda. El reparto se conoce
        al hacer la declaración.
        {!r.obligacion.obligado && " Si no la presentas, la mitad de lo retenido es para tu comunidad."}
      </p>
      <p className="mt-3 text-sm">
        La norma: <Norma fuente={r.fuenteRepartoIrpf} />
      </p>

      {cotizacion && (
        <CuadroCotizacion c={cotizacion} ejercicio={r.ejercicio} enParo={reparto.cotizadoEnParo} />
      )}
    </section>
  );
}

function CuadroCotizacion({
  c,
  ejercicio,
  enParo,
}: {
  c: Cotizacion;
  ejercicio: number;
  enParo: string;
}) {
  return (
    <>
      <h3 className="mt-8 text-lg font-bold">Qué paga la empresa y qué pagas tú</h3>
      <p className="mt-2">
        Las dos partes van a la Seguridad Social y a los organismos ligados a ella. Tu parte se
        descuenta de tu sueldo bruto; la de la empresa se paga aparte.
      </p>
      <table className="mt-4 w-full text-[0.95rem]">
        <thead>
          <tr className="border-b-2 border-stone-800 align-bottom">
            <th scope="col" className="py-2 text-left">Para qué</th>
            <th scope="col" className="py-2 pl-3 text-right">Empresa</th>
            <th scope="col" className="py-2 pl-3 text-right">Tú</th>
          </tr>
        </thead>
        <tbody>
          {c.conceptos.map((x) => (
            <tr key={x.nombre} className="border-b border-stone-300 align-top">
              <th scope="row" className="py-2 text-left font-normal">
                {x.nombre}
                <span className="block text-stone-700">{x.paraQue}</span>
              </th>
              <td className={celda}>{euros(x.empresa)}</td>
              <td className={celda}>{euros(x.trabajador)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="font-bold">
          <tr className="align-top">
            <th scope="row" className="py-2 text-left">Total</th>
            <td className={celda}>
              {euros(c.empresa)}
              <span className="block font-normal text-stone-700">estimado</span>
            </td>
            <td className={celda}>
              {euros(c.trabajador)}
              <span className="block font-normal text-stone-700">lo que escribiste</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <div className="mt-5 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4">
        <p>
          <strong>La parte de la empresa es una estimación.</strong> La calculamos a partir de lo que
          cotizaste tú, como si tuvieras contrato indefinido todo el año.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Con contrato temporal, la empresa paga algo más. Con bonificaciones, menos.</li>
          <li>
            Falta la cuota por accidentes de trabajo: la paga entera la empresa y depende de su
            actividad.
          </li>
          {Number(enParo) > 0 && (
            <li>El paro se cotiza de otra forma: los {euros(enParo)} que te descontaron no están aquí.</li>
          )}
        </ul>
      </div>
      <p className="mt-3 text-sm">Las normas de {ejercicio}:</p>
      <ul className="text-sm">
        {c.fuentes.map((f) => (
          <li key={f.norma}>
            <Norma fuente={f} />
          </li>
        ))}
      </ul>
    </>
  );
}
