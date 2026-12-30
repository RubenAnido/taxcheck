import { idMaternidad, type Errores, type MaternidadEscrita } from "@/entrada/renta";
import { Campo } from "./Campo";

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

interface SelectorProps {
  id: string;
  etiqueta: string;
  ayuda?: string;
  vacio: string;
  sufijo?: string;
  valor: string;
  error?: string | undefined;
  alCambiar: (valor: string) => void;
}

function SelectorMes({ id, etiqueta, ayuda, vacio, sufijo = "", valor, error, alCambiar }: SelectorProps) {
  const descrito = [error && `${id}-error`, ayuda && `${id}-ayuda`].filter(Boolean).join(" ");
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {etiqueta}
      </label>
      {ayuda && (
        <p id={`${id}-ayuda`} className="mt-1 text-sm text-stone-700">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-red-800">
          Error: {error}
        </p>
      )}
      <select
        id={id}
        value={valor}
        onChange={(e) => alCambiar(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={descrito || undefined}
        className={`mt-2 w-full max-w-xs rounded-md border bg-white px-3 py-3 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
          error ? "border-2 border-red-800" : "border-stone-500"
        }`}
      >
        <option value="">{vacio}</option>
        {MESES.map((mes, i) => (
          <option key={mes} value={i + 1}>
            {mes}
            {sufijo}
          </option>
        ))}
      </select>
    </div>
  );
}

interface Props {
  clave: number;
  ejercicio: number;
  maternidad: MaternidadEscrita;
  errores: Errores;
  alCambiar: (cambios: Partial<MaternidadEscrita>, idCampo?: string) => void;
}

export function Maternidad({ clave, ejercicio, maternidad: m, errores, alCambiar }: Props) {
  const id = (campo: keyof MaternidadEscrita) => idMaternidad(clave, campo);
  const cambiar = (campo: keyof MaternidadEscrita) => (valor: string) =>
    alCambiar({ [campo]: valor }, id(campo));
  return (
    <div className="mt-5 rounded-md border border-stone-400 p-4">
      <p className="font-semibold">Deducción por maternidad: hasta 1.200 € al año</p>
      <p className="mt-1 text-sm text-stone-700">La tienes si cumples todo esto:</p>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-stone-700">
        <li>
          Eres su madre. También el padre o el tutor, si la madre murió antes de {ejercicio} o si
          tiene él solo la custodia desde entonces.
        </li>
        <li>
          Al nacer cobrabas el paro o estabas de alta en la Seguridad Social. También vale un alta
          posterior, con 30 días cotizados en total.
        </li>
        <li>
          Nadie cobró por este hijo el complemento de ayuda para la infancia, que va con el ingreso
          mínimo vital. Si fue solo algunos meses, aún no lo calculamos.
        </li>
      </ul>
      <label className="mt-3 flex items-start gap-3 py-1">
        <input
          type="checkbox"
          checked={m.aplica}
          onChange={(e) => alCambiar({ aplica: e.target.checked })}
          className="mt-0.5 size-5 shrink-0 accent-teal-800"
        />
        <span>Cumplo todo</span>
      </label>
      {m.aplica && (
        <div className="mt-4 space-y-7">
          <SelectorMes
            id={id("mesNacimiento")}
            etiqueta="Mes en que nació"
            vacio="Elige uno"
            valor={m.mesNacimiento}
            error={errores[id("mesNacimiento")]}
            alCambiar={cambiar("mesNacimiento")}
          />
          <SelectorMes
            id={id("altaPosterior")}
            etiqueta="Desde cuándo tienes derecho"
            ayuda="Si te diste de alta después del parto, el mes en que llegaste a 30 días cotizados."
            vacio={`Desde que nació, o antes de ${ejercicio}`}
            sufijo={` de ${ejercicio}`}
            valor={m.altaPosterior}
            error={errores[id("altaPosterior")]}
            alCambiar={cambiar("altaPosterior")}
          />
          <Campo
            id={id("anticipado")}
            etiqueta="Lo que ya cobraste por adelantado"
            ayuda={`Si pediste los 100 € al mes, suma lo que te pagó Hacienda por ${ejercicio}.`}
            unidad="€"
            opcional
            valor={m.anticipado}
            error={errores[id("anticipado")]}
            alCambiar={cambiar("anticipado")}
          />
          <Campo
            id={id("mesesGuarderia")}
            etiqueta="Meses de guardería"
            ayuda="Solo meses enteros, en un centro autorizado y desde que tienes derecho. El año en que cumple 3, solo hasta agosto."
            opcional
            valor={m.mesesGuarderia}
            error={errores[id("mesesGuarderia")]}
            alCambiar={cambiar("mesesGuarderia")}
          />
          <Campo
            id={id("gastoGuarderia")}
            etiqueta="Lo que costó la guardería"
            ayuda="Lo que pagasteis entre los dos: matrícula, asistencia y comida. Sin ayudas ni lo que pagó tu empresa."
            unidad="€"
            opcional
            valor={m.gastoGuarderia}
            error={errores[id("gastoGuarderia")]}
            alCambiar={cambiar("gastoGuarderia")}
          />
        </div>
      )}
    </div>
  );
}
