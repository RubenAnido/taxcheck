import type { Ref } from "react";
import { edadDeMaternidad, idHijo, type Errores, type HijoEscrito } from "@/entrada/renta";
import { euros } from "@/motor/explicacion";
import type { ValoresEstado } from "@/valores/tipos";
import { Campo } from "./Campo";
import { Maternidad } from "./Maternidad";

interface Props {
  hijos: HijoEscrito[];
  ejercicio: number;
  /** Edad a la que se acaba la deducción por maternidad. */
  maternidadHasta: number;
  requisitos: ValoresEstado["requisitosHijos"];
  errores: Errores;
  /** Botón de añadir, para devolverle el foco. */
  ref: Ref<HTMLButtonElement>;
  claseBoton: string;
  alAnadir: () => void;
  alQuitar: (clave: number) => void;
  alCambiar: (clave: number, cambios: Partial<HijoEscrito>, idCampo?: string) => void;
}

export function Hijos({
  hijos,
  ejercicio,
  maternidadHasta,
  requisitos,
  errores,
  ref,
  claseBoton,
  alAnadir,
  alQuitar,
  alCambiar,
}: Props) {
  const { menorDe, rentasMaximas, rentasMaximasSiDeclara } = requisitos;
  return (
    <section aria-labelledby="titulo-hijos" className="mt-8">
      <h3 id="titulo-hijos" className="text-lg font-bold">
        Tus hijos
      </h3>
      <p className="mt-1 text-sm text-stone-700">
        Añade a los que cumplían todo esto el 31 de diciembre: tener menos de {menorDe} años, vivir
        contigo o depender de ti, no haber ganado más de {euros(rentasMaximas)} en el año y no
        presentar su propia declaración con más de {euros(rentasMaximasSiDeclara)}.
      </p>
      {hijos.map((h, i) => (
        <fieldset key={h.clave} className="mt-4 min-w-0 rounded-lg border border-stone-400 px-4 pb-4 sm:px-6">
          <legend className="px-2 font-bold">Hijo {i + 1}</legend>
          <Campo
            id={idHijo(h.clave)}
            etiqueta="Año de nacimiento"
            ayuda="Si es adoptado o acogido, puede corresponderte más de lo que calculamos."
            valor={h.nacimiento}
            error={errores[idHijo(h.clave)]}
            alCambiar={(nacimiento) => alCambiar(h.clave, { nacimiento }, idHijo(h.clave))}
          />
          <div role="radiogroup" aria-labelledby={`hijo-${h.clave}-reparto`} className="mt-5">
            <p id={`hijo-${h.clave}-reparto`} className="font-semibold">
              ¿Quién aplica el mínimo por este hijo?
            </p>
            {(
              [
                ["mitad", "A medias", "Vivís con el otro progenitor o tenéis custodia compartida."],
                [
                  "entero",
                  "Yo entero",
                  "Tienes la custodia exclusiva o no hay otro progenitor. Si el otro ayuda a mantenerlo sin una pensión fijada por un juez, es a medias.",
                ],
              ] as const
            ).map(([valor, nombre, ayuda]) => (
              <label key={valor} className="mt-2 flex items-start gap-3 py-1">
                <input
                  type="radio"
                  name={`hijo-${h.clave}-reparto`}
                  checked={h.reparto === valor}
                  onChange={() => alCambiar(h.clave, { reparto: valor })}
                  className="mt-0.5 size-5 shrink-0 accent-teal-800"
                />
                <span>
                  {nombre}
                  <span className="block text-sm text-stone-700">{ayuda}</span>
                </span>
              </label>
            ))}
          </div>
          {edadDeMaternidad(h.nacimiento, ejercicio, maternidadHasta) && (
            <Maternidad
              clave={h.clave}
              ejercicio={ejercicio}
              maternidad={h.maternidad}
              errores={errores}
              alCambiar={(cambios, campo) =>
                alCambiar(h.clave, { maternidad: { ...h.maternidad, ...cambios } }, campo)
              }
            />
          )}
          <button
            type="button"
            onClick={() => alQuitar(h.clave)}
            className="mt-3 py-2 font-semibold text-teal-900 underline focus-visible:outline-3 focus-visible:outline-teal-700"
          >
            Quitar hijo {i + 1}
          </button>
        </fieldset>
      ))}
      <button ref={ref} type="button" onClick={alAnadir} className={`${claseBoton} mt-4`}>
        + Añadir un hijo
      </button>
    </section>
  );
}
