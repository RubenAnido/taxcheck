import type { ReactNode, Ref } from "react";
import { euros, type Paso } from "@/motor/explicacion";
import type { AhorroHijos, ResultadoRenta } from "@/motor/renta";
import type { Reparto as DatosReparto } from "@/motor/reparto";
import { Norma } from "./Norma";
import { Reparto } from "./Reparto";

const GRUPOS: { titulo: string; pasos: string[] }[] = [
  {
    titulo: "Sobre qué se calcula",
    pasos: ["ingresos", "seguridad-social", "otros-gastos", "reduccion-trabajo", "ahorro", "ventas", "perdidas"],
  },
  {
    titulo: "Cuánto impuesto te corresponde",
    pasos: ["cuota-estado", "cuota-comunidad", "cuota-ahorro", "deduccion-comunidad", "deduccion-salario-minimo"],
  },
  { titulo: "Lo que falta o sobra", pasos: ["maternidad", "resultado"] },
];

const fecha = (iso: string) => {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return `${dia}/${mes}/${ano}`;
};

const porcentaje = (p: string) => `${p.replace(".", ",")} %`;

function Retenciones({ r }: { r: ResultadoRenta }) {
  const celda = "py-2 pl-3 text-right tabular-nums";
  return (
    <section aria-labelledby="retenciones" className="mt-10">
      <h2 id="retenciones" className="text-2xl font-bold">
        Qué te retuvo cada pagador
      </h2>
      <p className="mt-2">
        Cada pagador calcula la retención solo con lo que te paga él, como si no hubiera otro. Si es
        poco, puede no retenerte nada. En la declaración se suma todo y el porcentaje que te
        corresponde suele ser mayor: por eso es frecuente que salga a pagar.
      </p>
      <table className="mt-4 w-full text-[0.95rem]">
        <thead>
          <tr className="border-b-2 border-stone-800 align-bottom">
            <th scope="col" className="py-2 text-left">Pagador</th>
            <th scope="col" className="py-2 pl-3 text-right">Cobraste</th>
            <th scope="col" className="py-2 pl-3 text-right">Te retuvo</th>
          </tr>
        </thead>
        <tbody>
          {r.retenciones.map((p) => (
            <tr key={p.nombre} className="border-b border-stone-300 align-top">
              <th scope="row" className="py-2 text-left font-normal">{p.nombre}</th>
              <td className={celda}>{euros(p.ingresos)}</td>
              <td className={celda}>
                {euros(p.retenido)}
                <span className="block text-stone-700">{porcentaje(p.porcentaje)}</span>
              </td>
            </tr>
          ))}
          {r.ahorro && (
            <tr className="border-b border-stone-300 align-top">
              <th scope="row" className="py-2 text-left font-normal">Tus ahorros</th>
              <td className={celda}>{euros(r.ahorro.integro)}</td>
              <td className={celda}>
                {euros(r.ahorro.retenido)}
                <span className="block text-stone-700">{porcentaje(r.ahorro.porcentajeRetenido)}</span>
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr className="align-top font-bold">
            <th scope="row" className="py-2 text-left">Te correspondía</th>
            <td className={celda}>{euros(r.totalCobrado)}</td>
            <td className={celda}>
              {euros(r.impuesto)}
              <span className="block">{porcentaje(r.porcentajeImpuesto)}</span>
            </td>
          </tr>
        </tfoot>
      </table>
      <p className="mt-3 text-sm">
        La norma: <Norma fuente={r.fuenteRetenciones} />
      </p>
    </section>
  );
}

function Ahorros({ a }: { a: NonNullable<ResultadoRenta["ahorro"]> }) {
  const diferencia = Number(a.diferencia);
  return (
    <section aria-labelledby="ahorro" className="mt-10">
      <h2 id="ahorro" className="text-2xl font-bold">
        {Number(a.impuesto) === 0 ? "Tus ahorros no pagan impuesto" : `Tus ahorros pagan ${euros(a.impuesto)}`}
      </h2>
      <p className="mt-2">
        {a.hayVentas ? "Lo que ganas al vender, los intereses y los dividendos" : "Los intereses y dividendos"}{" "}
        no se suman al sueldo. Pagan aparte: el 19 % de los primeros
        6.000 € y algo más de lo que pase de ahí. La mitad es para el Estado y la otra mitad para tu
        comunidad, salvo si aprovechas aquí parte de tu mínimo personal, que puede ser distinto en
        cada una.
      </p>
      {Number(a.impuesto) + Number(a.retenido) > 0 && <p className="mt-2">
        Ya te retuvieron <strong className="tabular-nums">{euros(a.retenido)}</strong>
        {diferencia === 0 ? (
          ": justo lo que tocaba."
        ) : (
          <>
            : <strong className="tabular-nums">{euros(a.diferencia.replace("-", ""))}</strong>{" "}
            {diferencia > 0 ? "menos" : "más"} de lo que tocaba. Esa diferencia ya está en el
            resultado de arriba.
          </>
        )}
      </p>}
      {Number(a.pendienteDelAno) + Number(a.pendienteAnterior) > 0 && (
        <p className="mt-2">
          <strong>Guarda este dato:</strong> te quedan pérdidas sin restar,{" "}
          {[
            ...(Number(a.pendienteDelAno) > 0 ? [`${euros(a.pendienteDelAno)} de este año`] : []),
            ...(Number(a.pendienteAnterior) > 0 ? [`${euros(a.pendienteAnterior)} de años anteriores`] : []),
          ].join(" y ")}
          . Cada pérdida se puede restar en los cuatro años siguientes.
        </p>
      )}
    </section>
  );
}

function AhorroPorHijos({ a, faltaMaternidad }: { a: AhorroHijos; faltaMaternidad: boolean }) {
  const celda = "py-2 pl-3 text-right tabular-nums";
  return (
    <section aria-labelledby="hijos" className="mt-10">
      <h2 id="hijos" className="text-2xl font-bold">
        Tus hijos te ahorran {euros(a.ahorro)}
      </h2>
      <p className="mt-2">
        Una parte de lo que ganas no paga impuesto, porque la necesitas para vivir. Con hijos, esa
        parte crece: se llama mínimo por descendientes. El Estado y tu comunidad fijan cada uno el
        suyo.
      </p>
      <table className="mt-4 w-full text-[0.95rem]">
        <caption className="pb-1 text-left font-semibold">Cuánto crece esa parte</caption>
        <thead>
          <tr className="border-b-2 border-stone-800 align-bottom">
            <th scope="col" className="py-2 text-left">Hijo</th>
            <th scope="col" className="py-2 pl-3 text-right">Estado</th>
            <th scope="col" className="py-2 pl-3 text-right">Comunidad</th>
          </tr>
        </thead>
        <tbody>
          {a.hijos.map((h, i) => (
            <tr key={i} className="border-b border-stone-300 align-top">
              <th scope="row" className="py-2 text-left font-normal">
                {h.nombre}
                <span className="block text-stone-700">{h.detalle}</span>
              </th>
              <td className={celda}>{euros(h.estado)}</td>
              <td className={celda}>{euros(h.comunidad)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="font-bold">
          <tr className="align-top">
            <th scope="row" className="py-2 text-left">En total</th>
            <td className={celda}>{euros(a.minimoEstado)}</td>
            <td className={celda}>{euros(a.minimoComunidad)}</td>
          </tr>
          <tr className="border-t-2 border-stone-800 align-top">
            <th scope="row" className="py-2 text-left">Impuesto que te ahorras</th>
            <td className={celda}>{euros(a.ahorroEstado)}</td>
            <td className={celda}>{euros(a.ahorroComunidad)}</td>
          </tr>
        </tfoot>
      </table>
      {a.deduccionPerdida !== "0.00" && (
        <p className="mt-3">
          El ahorro final es de {euros(a.ahorro)}: a la suma hay que quitarle{" "}
          {euros(a.deduccionPerdida)}, que ya te ahorraba la deducción ligada al salario mínimo.
        </p>
      )}
      <p className="mt-3 text-sm">La norma:</p>
      <ul className="text-sm">
        {a.fuentes.map((f) => (
          <li key={f.norma}>
            <Norma fuente={f} />
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4">
        <p>
          <strong>Puede salirte mejor.</strong> Aún no calculamos:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {faltaMaternidad && (
            <li>
              la deducción por maternidad: si la madre eres tú, rellénala arriba, en los datos del hijo;
            </li>
          )}
          <li>la de familia numerosa, o la de quien cría solo a dos hijos;</li>
          <li>las deducciones por hijos de tu comunidad;</li>
          <li>la declaración conjunta, que puede convenir si crías a tus hijos sin pareja.</li>
        </ul>
      </div>
    </section>
  );
}

function Obligacion({ r }: { r: ResultadoRenta }) {
  const { obligado, motivo, fuente } = r.obligacion;
  return (
    <section aria-labelledby="obligacion" className="mt-10">
      <h2 id="obligacion" className="text-2xl font-bold">
        {obligado ? "Tienes que declarar" : "Por ingresos, no tienes que declarar"}
      </h2>
      <p className="mt-2">{motivo}</p>
      {!obligado && (
        <p className="mt-2">
          {r.resultado.startsWith("-")
            ? "Aun así, te interesa: si no la presentas, no te devuelven el dinero."
            : Number(r.resultado) > 0
              ? "Si no estás obligado y no la presentas, no tienes que pagar esa diferencia."
              : "Presentarla no cambiaría nada: no te sale ni a pagar ni a devolver."}
        </p>
      )}
      {!obligado && r.ahorro && Number(r.ahorro.integro) > 1000 && (
        <p className="mt-2">
          Las letras del Tesoro tienen otro límite: si ganaste más de 1.000 € con ellas, tienes que
          declarar.
        </p>
      )}
      {!obligado && (
        <p className="mt-2">
          <strong>Ojo:</strong> hay quien debe declarar aunque cobre poco. Por ejemplo, si en algún
          momento del año tuviste alta de autónomo, si recibes el ingreso mínimo vital o si restas
          aportaciones a un plan de pensiones.
        </p>
      )}
      <p className="mt-3 text-sm">
        La norma: <Norma fuente={fuente} />
      </p>
    </section>
  );
}

function Desplegable({ paso }: { paso: Paso }) {
  return (
    <details className="group border-t border-stone-300">
      <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-3 hover:bg-stone-100 focus-visible:outline-3 focus-visible:outline-teal-700 [&::-webkit-details-marker]:hidden">
        <span className="flex gap-2">
          <span aria-hidden="true" className="self-start text-teal-800 transition-transform group-open:rotate-90 motion-reduce:transition-none">
            ▸
          </span>
          <span className="underline decoration-stone-400 underline-offset-4">{paso.nombre}</span>
        </span>
        <span className="shrink-0 font-semibold tabular-nums">{euros(paso.importe)}</span>
      </summary>
      <dl className="mb-4 ml-5 space-y-3 border-l-2 border-teal-700 pl-4 text-[0.95rem] [&_dt]:font-semibold">
        <div>
          <dt>Qué es</dt>
          <dd>{paso.queEs}</dd>
        </div>
        <div>
          <dt>La cuenta</dt>
          <dd className="tabular-nums">{paso.operacion}</dd>
        </div>
        <div>
          <dt>Por qué</dt>
          <dd>{paso.motivo}</dd>
        </div>
        {paso.destino && (
          <div>
            <dt>Quién lo paga y quién lo recibe</dt>
            <dd>{paso.destino}</dd>
          </div>
        )}
        <div>
          <dt>La norma</dt>
          <dd>
            <ul>
              {paso.fuentes.map((f) => (
                <li key={f.norma}>
                  <Norma fuente={f} />
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </details>
  );
}

interface Props {
  r: ResultadoRenta;
  reparto: DatosReparto;
  ref: Ref<HTMLHeadingElement>;
  /** Avisos que van justo después del resultado. */
  children?: ReactNode;
}

export function Resultado({ r, reparto, ref, children }: Props) {
  const importe = euros(r.resultado.replace("-", ""));
  const aDevolver = r.resultado.startsWith("-");
  const cero = Number(r.resultado) === 0;
  return (
    <section aria-labelledby="resultado" className="mt-12">
      <div className="rounded-lg border-2 border-teal-800 bg-teal-50 p-5 sm:p-6">
        <h2 id="resultado" ref={ref} tabIndex={-1} className="text-2xl font-bold outline-none sm:text-3xl">
          {cero ? "Ni a pagar ni a devolver" : aDevolver ? "Te devolverían " : "Tendrías que pagar "}
          {!cero && <span className="whitespace-nowrap tabular-nums">{importe}</span>}
        </h2>
        <p className="mt-3">
          Ya pagaste por adelantado <strong className="tabular-nums">{euros(r.pagosACuenta)}</strong> y
          te correspondía pagar <strong className="tabular-nums">{euros(r.impuesto)}</strong>.
          {r.maternidad && Number(r.maternidad.ahorro) !== 0 && (
            <>
              {" "}
              {Number(r.maternidad.ahorro) > 0
                ? "Además, el resultado cuenta a tu favor "
                : "Además, tienes que devolver "}
              <strong className="tabular-nums">{euros(r.maternidad.ahorro.replace("-", ""))}</strong> por
              maternidad.
            </>
          )}
        </p>
        <p className="mt-3 text-sm text-stone-700">
          Resultado orientativo: renta de {r.ejercicio}, {r.comunidad}, declaración individual. No es
          una web oficial ni sustituye a la Agencia Tributaria o a un asesor. Valores legales
          revisados el {fecha(r.valoresComprobados)}.
        </p>
        {!r.haySimuladorOficial && (
          <p className="mt-2 text-sm text-stone-700">
            <strong>Sin contrastar con el simulador oficial de {r.ejercicio}</strong>, que aún no ha
            salido. El método sí coincide con el simulador de 2025 en los casos probados.
          </p>
        )}
      </div>

      {Number(r.deduccionSalarioMinimo) > 0 && (
        <p className="mt-6 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4">
          <strong>No la pierdas:</strong> te corresponde la deducción ligada al salario mínimo (
          {euros(r.deduccionSalarioMinimo)}). El simulador oficial de 2025 no la aplicaba sola: había
          que rellenar la ventana «Deducción por obtención de rendimientos del trabajo». Comprueba
          que aparece en tu declaración de {r.ejercicio}.
        </p>
      )}

      {children}
      {r.retenciones.length > 1 && <Retenciones r={r} />}
      {r.ahorro && <Ahorros a={r.ahorro} />}
      {r.ahorroHijos && <AhorroPorHijos a={r.ahorroHijos} faltaMaternidad={r.puedeFaltarMaternidad} />}
      <Obligacion r={r} />

      <h2 className="mt-10 text-2xl font-bold">De dónde sale</h2>
      <p className="mt-1 text-stone-700">Pulsa cualquier línea para ver la cuenta, el motivo y la norma.</p>
      {GRUPOS.map((g) => (
        <div key={g.titulo} className="mt-6">
          <h3 className="pb-2 text-lg font-bold">{g.titulo}</h3>
          {g.pasos.map((id) => {
            const paso = r.pasos.find((p) => p.id === id);
            return paso && <Desplegable key={id} paso={paso} />;
          })}
          {g.pasos.includes("ingresos") && (
            <>
              <Total nombre={r.ahorro ? "Tributas por tu trabajo" : "Tributas por"} importe={r.baseLiquidable} />
              {r.ahorro && <Total nombre="Y por tus ahorros" importe={r.ahorro.base} />}
            </>
          )}
          {g.pasos.includes("cuota-estado") && (
            <Total nombre="Tu impuesto del año" importe={r.impuesto} />
          )}
        </div>
      ))}

      {Number(reparto.total) > 0 && <Reparto r={r} reparto={reparto} />}
    </section>
  );
}

function Total({ nombre, importe }: { nombre: string; importe: string }) {
  return (
    <p className="flex justify-between gap-4 border-t-2 border-stone-800 py-3 font-bold">
      <span>{nombre}</span>
      <span className="tabular-nums">{euros(importe)}</span>
    </p>
  );
}
