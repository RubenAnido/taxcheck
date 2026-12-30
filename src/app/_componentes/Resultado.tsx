import type { Ref } from "react";
import { euros, type Paso } from "@/motor/explicacion";
import type { ResultadoRenta } from "@/motor/renta";

const GRUPOS: { titulo: string; pasos: string[] }[] = [
  {
    titulo: "Sobre qué se calcula",
    pasos: ["ingresos", "seguridad-social", "otros-gastos", "reduccion-trabajo"],
  },
  {
    titulo: "Cuánto impuesto te corresponde",
    pasos: ["cuota-estado", "cuota-comunidad", "deduccion-salario-minimo"],
  },
  { titulo: "Lo que falta o sobra", pasos: ["resultado"] },
];

const fecha = (iso: string) => iso.split("-").reverse().join("-");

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
                  <a href={f.enlace} rel="noreferrer" className="text-teal-900 underline">
                    {f.norma}
                  </a>{" "}
                  <span className="text-stone-600">
                    (comprobado el{" "}
                    <span className="whitespace-nowrap">{fecha(f.comprobado)}</span>)
                  </span>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </details>
  );
}

export function Resultado({ r, ref }: { r: ResultadoRenta; ref: Ref<HTMLHeadingElement> }) {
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
        </p>
        <p className="mt-3 text-sm text-stone-700">
          Resultado orientativo: renta de {r.ejercicio}, {r.comunidad}, declaración individual. No
          sustituye a la Agencia Tributaria ni a un asesor.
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
            <Total nombre="Tributas por" importe={r.baseLiquidable} />
          )}
          {g.pasos.includes("cuota-estado") && (
            <Total nombre="Tu impuesto del año" importe={r.impuesto} />
          )}
        </div>
      ))}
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
