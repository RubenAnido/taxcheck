"use client";

import { useState } from "react";
import { idCampo, type Errores, type Importe, type PagadorEscrito } from "@/entrada/renta";
import { Campo } from "./Campo";

interface DefinicionCampo {
  campo: Importe;
  etiqueta: string;
  ayuda: string;
}

const EMPRESA: DefinicionCampo[] = [
  {
    campo: "dinerario",
    etiqueta: "Lo que cobraste en dinero",
    ayuda:
      "En el certificado: retribuciones dinerarias, «Importe íntegro satisfecho». Si estuviste de baja, suma también la línea de incapacidad laboral. En las nóminas: el sueldo bruto, sin la especie ni las dietas exentas.",
  },
  {
    campo: "seguridadSocial",
    etiqueta: "Seguridad Social que pagaste",
    ayuda:
      "En el certificado: «Gastos fiscalmente deducibles». En las nóminas: lo que te descuentan a ti, no lo que paga la empresa.",
  },
  {
    campo: "retencion",
    etiqueta: "IRPF que te retuvieron",
    ayuda:
      "En el certificado: «Retenciones practicadas». Suma también la de las bajas. En las nóminas: el descuento de IRPF, en euros.",
  },
];

const PARO: DefinicionCampo[] = [
  {
    campo: "dinerario",
    etiqueta: "Paro que cobraste",
    ayuda: "En el certificado del SEPE: «Importe íntegro satisfecho». Es el importe bruto.",
  },
  {
    campo: "seguridadSocial",
    etiqueta: "Seguridad Social que te descontaron",
    ayuda: "En el certificado: «Gastos fiscalmente deducibles». Si no aparece, escribe 0.",
  },
  {
    campo: "retencion",
    etiqueta: "IRPF que te retuvieron",
    ayuda: "En el certificado: «Retenciones practicadas». A menudo es 0.",
  },
];

const ESPECIE: DefinicionCampo[] = [
  {
    campo: "especie",
    etiqueta: "Valor de lo cobrado en especie",
    ayuda: "En el certificado: retribuciones en especie, «Valoración».",
  },
  {
    campo: "ingresoACuenta",
    etiqueta: "Ingresos a cuenta efectuados",
    ayuda: "Lo que tu empresa adelantó a Hacienda por esa especie.",
  },
  {
    campo: "ingresoACuentaRepercutido",
    etiqueta: "Ingresos a cuenta repercutidos",
    ayuda: "La parte de ese adelanto que te descontaron en la nómina.",
  },
];

interface Props {
  pagador: PagadorEscrito;
  numero: number;
  errores: Errores;
  alCambiar: (cambios: Partial<PagadorEscrito>, idCampo?: string) => void;
  /** Ausente si es el único pagador. */
  alQuitar?: (() => void) | undefined;
}

export function Pagador({ pagador, numero, errores, alCambiar, alQuitar }: Props) {
  const [abierto, setAbierto] = useState(false);
  const errorEnEspecie = ESPECIE.some((c) => errores[idCampo(pagador.clave, c.campo)]);

  const pintar = (c: DefinicionCampo, opcional = false) => {
    const id = idCampo(pagador.clave, c.campo);
    return (
      <Campo
        key={c.campo}
        id={id}
        etiqueta={c.etiqueta}
        ayuda={c.ayuda}
        unidad="€"
        opcional={opcional}
        valor={pagador[c.campo]}
        error={errores[id]}
        alCambiar={(valor) => alCambiar({ [c.campo]: valor }, id)}
      />
    );
  };

  return (
    <fieldset className="mt-8 min-w-0 rounded-lg border border-stone-400 px-4 pb-6 sm:px-6">
      <legend className="px-2 text-lg font-bold">
        {alQuitar ? `Pagador ${numero}` : "Quién te pagó"}
      </legend>
      <div role="radiogroup" aria-label="Tipo de pagador" className="flex flex-wrap gap-x-6 gap-y-2 py-3">
        {(["empresa", "paro"] as const).map((tipo) => (
          <label key={tipo} className="flex items-center gap-2 py-1">
            <input
              type="radio"
              name={`pagador-${pagador.clave}-tipo`}
              checked={pagador.tipo === tipo}
              onChange={() => alCambiar({ tipo })}
              className="size-5 accent-teal-800"
            />
            {tipo === "empresa" ? "Una empresa" : "El SEPE (paro)"}
          </label>
        ))}
      </div>
      <div className="mt-3 space-y-7">
        {(pagador.tipo === "empresa" ? EMPRESA : PARO).map((c) => pintar(c))}
      </div>
      {pagador.tipo === "empresa" && (
        <details
          open={abierto || errorEnEspecie}
          onToggle={(e) => setAbierto(e.currentTarget.open)}
          className="mt-7 rounded-md border border-stone-400 p-4"
        >
          <summary className="cursor-pointer font-semibold focus-visible:outline-3 focus-visible:outline-teal-700">
            También cobré en especie: seguro, coche, vivienda, préstamo, hipoteca o anticipo de mi
            empresa…
          </summary>
          <p className="mt-4">
            Un préstamo, una hipoteca o un anticipo de tu empresa sin intereses, o con un interés más
            bajo de lo normal, también es sueldo en especie. No cuenta el dinero prestado, sino los
            intereses que te ahorras.
          </p>
          <p className="mt-3">
            El importe está en el certificado de retenciones. Si tuviste algo de esto y lo dejas vacío,
            lo normal es que el resultado te salga mejor de lo real.
          </p>
          <div className="mt-5 space-y-7">{ESPECIE.map((c) => pintar(c, true))}</div>
        </details>
      )}
      {alQuitar && (
        <button
          type="button"
          onClick={alQuitar}
          className="mt-5 py-2 font-semibold text-teal-900 underline focus-visible:outline-3 focus-visible:outline-teal-700"
        >
          Quitar pagador {numero}
        </button>
      )}
    </fieldset>
  );
}
