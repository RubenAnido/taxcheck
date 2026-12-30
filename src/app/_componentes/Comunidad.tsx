import type { DeduccionesSinCalcular } from "@/valores/2026/deducciones-comunidad";
import type { ValoresComunidad } from "@/valores/tipos";
import { Norma } from "./Norma";

interface Props {
  ejercicio: number;
  opciones: Pick<ValoresComunidad, "id" | "nombre">[];
  valor: string;
  error?: string | undefined;
  alCambiar: (id: string) => void;
}

export function Comunidad({ ejercicio, opciones, valor, error, alCambiar }: Props) {
  return (
    <div>
      <label htmlFor="comunidad" className="block font-semibold">
        Comunidad donde vivías
      </label>
      <p id="comunidad-ayuda" className="mt-1 text-sm text-stone-700">
        Donde pasaste más días de {ejercicio}. El País Vasco y Navarra tienen su propio impuesto, y
        Ceuta y Melilla, reglas especiales: aún no los calculamos.
      </p>
      {error && (
        <p id="comunidad-error" className="mt-2 text-sm font-semibold text-red-800">
          Error: {error}
        </p>
      )}
      <select
        id="comunidad"
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "comunidad-error comunidad-ayuda" : "comunidad-ayuda"}
        className={`mt-2 w-full max-w-xs rounded-md border bg-white px-3 py-3 text-lg focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
          error ? "border-2 border-red-800" : "border-stone-500"
        }`}
      >
        <option value="">Elige una</option>
        {opciones.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nombre}
          </option>
        ))}
      </select>
    </div>
  );
}

export function DeduccionesComunidad({
  enFrase,
  deducciones,
}: {
  enFrase: string;
  deducciones: DeduccionesSinCalcular;
}) {
  return (
    <section
      aria-labelledby="deducciones-comunidad"
      className="mt-6 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4"
    >
      <h2 id="deducciones-comunidad" className="font-bold">
        Quizá pagues menos por vivir en {enFrase}
      </h2>
      <p className="mt-1">
        Tiene deducciones propias que aún no calculamos. Cada una pide sus requisitos. Por ejemplo:
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {deducciones.ejemplos.map((e) => (
          <li key={e}>{e}</li>
        ))}
      </ul>
      <p className="mt-3 text-sm">
        La lista completa: <Norma fuente={deducciones.fuente} />
      </p>
    </section>
  );
}
