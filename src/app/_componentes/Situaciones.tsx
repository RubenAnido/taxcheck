import { SITUACIONES, type Efecto } from "@/entrada/situaciones";

interface Props {
  ejercicio: number;
  marcadas: string[];
  alCambiar: (marcadas: string[]) => void;
}

export function Situaciones({ ejercicio, marcadas, alCambiar }: Props) {
  return (
    <fieldset className="mt-8 min-w-0 rounded-lg border border-stone-400 px-4 pb-5 sm:px-6">
      <legend className="px-2 text-lg font-bold">¿Tuviste algo de esto en {ejercicio}?</legend>
      <p className="mt-1 text-sm text-stone-700">
        Aún no lo calculamos. Márcalo y te diremos cómo puede cambiar tu resultado.
      </p>
      <div className="mt-3 space-y-1">
        {SITUACIONES.map(({ id, etiqueta }) => (
          <label key={id} className="flex items-start gap-3 py-1.5">
            <input
              type="checkbox"
              checked={marcadas.includes(id)}
              onChange={(e) =>
                alCambiar(e.target.checked ? [...marcadas, id] : marcadas.filter((m) => m !== id))
              }
              className="mt-0.5 size-5 shrink-0 accent-teal-800"
            />
            <span>{etiqueta}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const TITULOS: Record<Efecto, string> = {
  mejor: "Seguramente te sale mejor",
  peor: "Seguramente te sale peor",
  depende: "Puede salirte mejor o peor",
};

export function AvisoSituaciones({ marcadas }: { marcadas: string[] }) {
  const elegidas = SITUACIONES.filter((s) => marcadas.includes(s.id));
  if (elegidas.length === 0) return null;
  return (
    <section
      aria-labelledby="situaciones"
      className="mt-6 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4"
    >
      <h2 id="situaciones" className="font-bold">
        Tu resultado real será distinto
      </h2>
      <p className="mt-1">No hemos contado lo que marcaste:</p>
      {(["mejor", "peor", "depende"] as const).map((efecto) => {
        const grupo = elegidas.filter((s) => s.efecto === efecto);
        return (
          grupo.length > 0 && (
            <div key={efecto} className="mt-3">
              <h3 className="font-semibold">{TITULOS[efecto]}</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {grupo.map((s) => (
                  <li key={s.id}>
                    {s.etiqueta}: {s.porQue}
                  </li>
                ))}
              </ul>
            </div>
          )
        );
      })}
    </section>
  );
}
