"use client";

import { useState, type ReactNode } from "react";
import {
  idAhorro,
  idVentas,
  type AhorroEscrito,
  type Errores,
  type VentasEscritas,
} from "@/entrada/renta";
import { Campo } from "./Campo";

interface Definicion<C extends string> {
  campo: C;
  etiqueta: string;
  ayuda: string;
  opcional?: boolean;
}

const CAMPOS: Definicion<keyof AhorroEscrito>[] = [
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

const camposVentas = (ejercicio: number): Definicion<keyof VentasEscritas>[] => [
  {
    campo: "gananciasFondos",
    etiqueta: "Ganancias con fondos de inversión",
    ayuda: "Lo que ganaste al sacar dinero. Pasarlo de un fondo a otro no cuenta.",
    opcional: true,
  },
  {
    campo: "gananciasOtras",
    etiqueta: "Ganancias con acciones y criptomonedas",
    ayuda: "También con fondos cotizados (ETF). Cambiar una criptomoneda por otra cuenta como venta.",
    opcional: true,
  },
  {
    campo: "perdidas",
    etiqueta: `Pérdidas de ${ejercicio}`,
    ayuda:
      "De fondos, acciones y criptomonedas, sin el signo menos. Una pérdida se aplaza, y no debes ponerla, si volviste a comprar lo mismo cerca de la venta, antes o después: en dos meses si son acciones de bolsa, o en un año si es un fondo que no cotiza.",
    opcional: true,
  },
  {
    campo: "perdidasAnteriores",
    etiqueta: `Pérdidas de ${ejercicio - 4} a ${ejercicio - 1} sin restar`,
    ayuda: "Están en tu última declaración, como saldos negativos pendientes de compensar.",
    opcional: true,
  },
  {
    campo: "retencion",
    etiqueta: "IRPF que te retuvieron al vender",
    ayuda: "Solo hay retención en los fondos: lo normal es el 19 % de la ganancia.",
    opcional: true,
  },
];

interface PanelProps<C extends string> {
  titulo: string;
  campos: Definicion<C>[];
  idDe: (campo: C) => string;
  valores: Record<C, string>;
  errores: Errores;
  alCambiar: (cambios: Partial<Record<C, string>>, campo?: string) => void;
  children: ReactNode;
}

function Panel<C extends string>({
  titulo, campos, idDe, valores, errores, alCambiar, children,
}: PanelProps<C>) {
  const [abierto, setAbierto] = useState(false);
  const conError = campos.some(({ campo }) => errores[idDe(campo)]);
  return (
    <details
      open={abierto || conError}
      onToggle={(e) => setAbierto(e.currentTarget.open)}
      className="mt-8 rounded-lg border border-stone-400 p-4 sm:px-6"
    >
      <summary className="cursor-pointer text-lg font-bold focus-visible:outline-3 focus-visible:outline-teal-700">
        {titulo}
      </summary>
      {children}
      <div className="mt-5 space-y-7">
        {campos.map(({ campo, etiqueta, ayuda, opcional }) => (
          <Campo
            key={campo}
            id={idDe(campo)}
            etiqueta={etiqueta}
            ayuda={ayuda}
            unidad="€"
            opcional={opcional ?? false}
            valor={valores[campo]}
            error={errores[idDe(campo)]}
            alCambiar={(valor) =>
              alCambiar({ [campo]: valor } as Partial<Record<C, string>>, idDe(campo))
            }
          />
        ))}
      </div>
    </details>
  );
}

interface AhorroProps {
  ahorro: AhorroEscrito;
  errores: Errores;
  alCambiar: (cambios: Partial<AhorroEscrito>, campo?: string) => void;
}

export function Ahorro({ ahorro, errores, alCambiar }: AhorroProps) {
  return (
    <Panel
      titulo="Tuve intereses o dividendos"
      campos={CAMPOS}
      idDe={idAhorro}
      valores={ahorro}
      errores={errores}
      alCambiar={alCambiar}
    >
      <p className="mt-4">
        Están en la información fiscal que te da cada banco a principios de año. Suma los de todos.
      </p>
    </Panel>
  );
}

interface VentasProps {
  ejercicio: number;
  ventas: VentasEscritas;
  errores: Errores;
  alCambiar: (cambios: Partial<VentasEscritas>, campo?: string) => void;
}

export function Ventas({ ejercicio, ventas, errores, alCambiar }: VentasProps) {
  return (
    <Panel
      titulo="Vendí acciones, fondos o criptomonedas"
      campos={camposVentas(ejercicio)}
      idDe={idVentas}
      valores={ventas}
      errores={errores}
      alCambiar={alCambiar}
    >
      <p className="mt-4">
        Escribe solo el total ganado y el total perdido. Suelen venir en la información fiscal de tu
        banco o de la plataforma donde vendiste.
      </p>
      <p className="mt-3">
        Si haces tú la cuenta, es el precio de venta menos el de compra, con las comisiones. Si
        compraste en varias veces, cuentan como vendidas las primeras que compraste.
      </p>
    </Panel>
  );
}
