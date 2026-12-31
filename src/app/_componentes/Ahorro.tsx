"use client";

import { useState } from "react";
import { idAhorro, type AhorroEscrito, type Errores } from "@/entrada/renta";
import { Campo } from "./Campo";

const CAMPOS: { campo: keyof AhorroEscrito; etiqueta: string; ayuda: string; opcional?: boolean }[] = [
  {
    campo: "intereses",
    etiqueta: "Intereses",
    ayuda:
      "De cuentas, depósitos, bonos y letras del Tesoro. El importe bruto, antes de la retención. Si la cuenta es de dos, solo tu parte.",
    opcional: true,
  },
  {
    campo: "dividendos",
    etiqueta: "Dividendos",
    ayuda: "Lo que te pagaron las empresas de las que tienes acciones. También el importe bruto.",
    opcional: true,
  },
  {
    campo: "gastos",
    etiqueta: "Gastos de administración y depósito",
    ayuda:
      "Lo que te cobró el banco por guardar tus acciones o bonos. No valen las comisiones de la cuenta ni las de compra y venta.",
    opcional: true,
  },
  {
    campo: "retencion",
    etiqueta: "IRPF que te retuvieron de todo ello",
    ayuda: "Lo normal es el 19 %. Las letras del Tesoro no llevan retención.",
  },
];

interface Props {
  ahorro: AhorroEscrito;
  errores: Errores;
  alCambiar: (cambios: Partial<AhorroEscrito>, campo?: string) => void;
}

export function Ahorro({ ahorro, errores, alCambiar }: Props) {
  const [abierto, setAbierto] = useState(false);
  const conError = CAMPOS.some(({ campo }) => errores[idAhorro(campo)]);
  return (
    <details
      open={abierto || conError}
      onToggle={(e) => setAbierto(e.currentTarget.open)}
      className="mt-8 rounded-lg border border-stone-400 p-4 sm:px-6"
    >
      <summary className="cursor-pointer text-lg font-bold focus-visible:outline-3 focus-visible:outline-teal-700">
        Tuve intereses o dividendos
      </summary>
      <p className="mt-4">
        Están en la información fiscal que te da cada banco a principios de año. Suma los de todos.
      </p>
      <div className="mt-5 space-y-7">
        {CAMPOS.map(({ campo, etiqueta, ayuda, opcional }) => (
          <Campo
            key={campo}
            id={idAhorro(campo)}
            etiqueta={etiqueta}
            ayuda={ayuda}
            unidad="€"
            opcional={opcional ?? false}
            valor={ahorro[campo]}
            error={errores[idAhorro(campo)]}
            alCambiar={(valor) => alCambiar({ [campo]: valor }, idAhorro(campo))}
          />
        ))}
      </div>
    </details>
  );
}
