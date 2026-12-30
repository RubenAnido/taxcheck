"use client";

import { useState } from "react";
import { euros } from "@/motor/explicacion";
import type { ResultadoAlquiler } from "@/motor/alquiler";
import { idAlquiler, type AlquilerEscrito, type Errores } from "@/entrada/renta";
import { Campo } from "./Campo";
import { Norma } from "./Norma";

interface Props {
  alquiler: AlquilerEscrito;
  dudaDesde: string;
  errores: Errores;
  alCambiar: (cambios: Partial<AlquilerEscrito>, campo?: string) => void;
}

export function Alquiler({ alquiler, dudaDesde, errores, alCambiar }: Props) {
  const [abierto, setAbierto] = useState(false);
  const conError = Boolean(errores[idAlquiler.anual] || errores[idAlquiler.desdeVigor]);
  return (
    <details
      open={abierto || conError}
      onToggle={(e) => setAbierto(e.currentTarget.open)}
      className="mt-8 rounded-lg border border-stone-400 p-4 sm:px-6"
    >
      <summary className="cursor-pointer text-lg font-bold focus-visible:outline-3 focus-visible:outline-teal-700">
        Vivo de alquiler
      </summary>
      <div className="mt-5 space-y-7">
        <Campo
          id={idAlquiler.anual}
          etiqueta="Alquiler que pagaste en el año"
          ayuda="Solo de tu vivienda habitual y solo lo que pagaste tú, sin la fianza."
          unidad="€"
          valor={alquiler.anual}
          error={errores[idAlquiler.anual]}
          alCambiar={(anual) => alCambiar({ anual }, idAlquiler.anual)}
        />
        <Campo
          id={idAlquiler.desdeVigor}
          etiqueta={`De ello, lo que pagaste desde el ${dudaDesde}`}
          ayuda="Es el día en que empezó la deducción. Aún no se sabe si los pagos anteriores cuentan."
          unidad="€"
          valor={alquiler.desdeVigor}
          error={errores[idAlquiler.desdeVigor]}
          alCambiar={(desdeVigor) => alCambiar({ desdeVigor }, idAlquiler.desdeVigor)}
        />
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={alquiler.otraVivienda}
            onChange={(e) => alCambiar({ otraVivienda: e.target.checked })}
            className="mt-1 size-5 shrink-0 accent-teal-800"
          />
          <span>
            Durante más de medio año, yo o mi familia (cónyuge e hijos menores) tuvimos otra vivienda
            entera a menos de 50 km.
          </span>
        </label>
      </div>
    </details>
  );
}

const saldo = (resultado: string) =>
  Number(resultado) === 0
    ? "Ni a pagar ni a devolver"
    : `${resultado.startsWith("-") ? "A devolver" : "A pagar"} ${euros(resultado.replace("-", ""))}`;

export function AhorroPorAlquiler({ a, dudaDesde }: { a: ResultadoAlquiler; dudaDesde: string }) {
  const primero = a.escenarios[0];
  return (
    <section aria-labelledby="alquiler" className="mt-10">
      <h2 id="alquiler" className="text-2xl font-bold">
        {primero
          ? `Por tu alquiler podrías ahorrar hasta ${euros(primero.ahorro)}`
          : "Deducción estatal por alquiler: no te toca"}
      </h2>
      {primero ? (
        <>
          <p className="mt-2">
            <strong>No está sumado al resultado de arriba.</strong> La deducción empezó el {dudaDesde}{" "}
            y no se ha aclarado si cuentan los pagos anteriores. Guarda los recibos de todo el año.
          </p>
          <table className="mt-4 w-full text-[0.95rem]">
            <thead>
              <tr className="border-b-2 border-stone-800 align-bottom">
                <th scope="col" className="py-2 text-left">Qué pagos cuentan</th>
                <th scope="col" className="py-2 pl-3 text-right">Ahorro</th>
                <th scope="col" className="py-2 pl-3 text-right">Tu renta quedaría</th>
              </tr>
            </thead>
            <tbody>
              {a.escenarios.map((x) => (
                <tr key={x.nombre} className="border-b border-stone-300 align-top">
                  <th scope="row" className="py-2 text-left font-normal">{x.nombre}</th>
                  <td className="py-2 pl-3 text-right tabular-nums">{euros(x.ahorro)}</td>
                  <td className="py-2 pl-3 text-right tabular-nums">{saldo(x.resultado)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
      <p className="mt-3">{a.motivo}</p>
      {primero && (
        <p className="mt-3">
          Si tu contrato es de antes de 2015 y ya te deducías el alquiler, solo puedes usar una de las
          dos deducciones, la antigua o esta.
        </p>
      )}
      <p className="mt-3">
        Tu comunidad puede tener otra deducción por alquiler, con sus propias condiciones. Aún no la
        calculamos.
      </p>
      <p className="mt-3 text-sm">La norma:</p>
      <ul className="text-sm">
        {a.fuentes.map((f) => (
          <li key={f.norma}>
            <Norma fuente={f} />
          </li>
        ))}
      </ul>
    </section>
  );
}
