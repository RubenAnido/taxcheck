interface Props {
  id: string;
  etiqueta: string;
  ayuda: string;
  valor: string;
  error?: string | undefined;
  opcional?: boolean;
  unidad?: string;
  alCambiar: (valor: string) => void;
}

export function Campo({ id, etiqueta, ayuda, valor, error, opcional, unidad, alCambiar }: Props) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {etiqueta}
        {opcional && <span className="font-normal text-stone-600"> (opcional)</span>}
      </label>
      <p id={`${id}-ayuda`} className="mt-1 text-sm text-stone-700">
        {ayuda}
      </p>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-red-800">
          Error: {error}
        </p>
      )}
      <div className="mt-2 flex items-center gap-2">
        <input
          id={id}
          type="text"
          inputMode={unidad ? "decimal" : "numeric"}
          autoComplete="off"
          value={valor}
          onChange={(e) => alCambiar(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error ${id}-ayuda` : `${id}-ayuda`}
          className={`w-44 rounded-md border bg-white px-3 py-2.5 text-lg tabular-nums focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
            error ? "border-2 border-red-800" : "border-stone-500"
          }`}
        />
        {unidad && <span aria-hidden="true">{unidad}</span>}
      </div>
    </div>
  );
}
