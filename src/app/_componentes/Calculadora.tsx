"use client";

import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import {
  FORMULARIO_VACIO,
  leerFormulario,
  type Campo as NombreCampo,
  type Errores,
  type Formulario,
} from "@/entrada/renta";
import { calcularRenta, type ResultadoRenta } from "@/motor/renta";
import { estado2026 } from "@/valores/2026/estado";
import { madrid2026 } from "@/valores/2026/madrid";
import { Campo } from "./Campo";
import { Resultado } from "./Resultado";

interface DefinicionCampo {
  id: NombreCampo;
  etiqueta: string;
  ayuda: string;
  unidad?: string;
  opcional?: boolean;
}

const PRINCIPALES: DefinicionCampo[] = [
  {
    id: "nacimiento",
    etiqueta: "Año de nacimiento",
    ayuda: "Desde los 65 años se paga menos.",
  },
  {
    id: "dinerario",
    etiqueta: "Lo que cobraste en dinero",
    ayuda:
      "En el certificado: retribuciones dinerarias, «Importe íntegro satisfecho». Si estuviste de baja, suma también la línea de incapacidad laboral. En las nóminas: el sueldo bruto, sin la especie ni las dietas exentas.",
    unidad: "€",
  },
  {
    id: "seguridadSocial",
    etiqueta: "Seguridad Social que pagaste",
    ayuda:
      "En el certificado: «Gastos fiscalmente deducibles». En las nóminas: lo que te descuentan a ti, no lo que paga la empresa.",
    unidad: "€",
  },
  {
    id: "retencion",
    etiqueta: "IRPF que te retuvieron",
    ayuda: "En el certificado: «Retenciones practicadas». Suma también la de las bajas. En las nóminas: el descuento de IRPF, en euros.",
    unidad: "€",
  },
];

const ESPECIE: DefinicionCampo[] = [
  {
    id: "especie",
    etiqueta: "Valor de lo cobrado en especie",
    ayuda: "En el certificado: retribuciones en especie, «Valoración».",
    unidad: "€",
    opcional: true,
  },
  {
    id: "ingresoACuenta",
    etiqueta: "Ingresos a cuenta efectuados",
    ayuda: "Lo que tu empresa adelantó a Hacienda por esa especie.",
    unidad: "€",
    opcional: true,
  },
  {
    id: "ingresoACuentaRepercutido",
    etiqueta: "Ingresos a cuenta repercutidos",
    ayuda: "La parte de ese adelanto que te descontaron en la nómina.",
    unidad: "€",
    opcional: true,
  },
];

const EJEMPLO: Formulario = {
  ...FORMULARIO_VACIO,
  nacimiento: "1985",
  dinerario: "30.000,00",
  seguridadSocial: "1.950,00",
  retencion: "4.900,00",
};

export function Calculadora() {
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [resultado, setResultado] = useState<ResultadoRenta | null>(null);
  const [especieAbierta, setEspecieAbierta] = useState(false);
  const tituloResultado = useRef<HTMLHeadingElement>(null);

  // Al cambiar un dato se retira el resultado: ya no correspondería a lo escrito.
  const cambiar = (campo: NombreCampo, valor: string) => {
    setFormulario((f) => ({ ...f, [campo]: valor }));
    setErrores((e) => ({ ...e, [campo]: undefined }));
    setResultado(null);
  };

  const calcular = (evento: FormEvent) => {
    evento.preventDefault();
    const leido = leerFormulario(formulario, estado2026.ejercicio);
    if ("errores" in leido) {
      const primero = [...PRINCIPALES, ...ESPECIE].find((c) => leido.errores[c.id]);
      flushSync(() => {
        setErrores(leido.errores);
        setResultado(null);
        if (ESPECIE.some((c) => leido.errores[c.id])) setEspecieAbierta(true);
      });
      if (primero) document.getElementById(primero.id)?.focus();
      return;
    }
    flushSync(() => {
      setErrores({});
      setResultado(calcularRenta(leido.datos, estado2026, madrid2026));
    });
    tituloResultado.current?.focus();
  };

  const rellenar = (nuevo: Formulario) => {
    setFormulario(nuevo);
    setErrores({});
    setResultado(null);
  };

  const pintar = (c: DefinicionCampo) => (
    <Campo
      key={c.id}
      {...c}
      valor={formulario[c.id]}
      error={errores[c.id]}
      alCambiar={(valor) => cambiar(c.id, valor)}
    />
  );
  const boton =
    "rounded-md px-5 py-3 font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

  return (
    <>
      <form onSubmit={calcular} noValidate className="mt-8">
        <h2 className="text-2xl font-bold">Tus datos de {estado2026.ejercicio}</h2>
        <p className="mt-1">
          Están en el certificado de retenciones que te da la empresa antes de la campaña de la
          renta. Si aún no lo tienes, suma tus nóminas del año, con las pagas extra.
        </p>
        <div className="mt-6 space-y-7">{PRINCIPALES.map(pintar)}</div>

        <details
          open={especieAbierta}
          onToggle={(e) => setEspecieAbierta(e.currentTarget.open)}
          className="mt-8 rounded-md border border-stone-400 p-4"
        >
          <summary className="cursor-pointer font-semibold focus-visible:outline-3 focus-visible:outline-teal-700">
            También cobré en especie: seguro, coche, vivienda…
          </summary>
          <div className="mt-5 space-y-7">{ESPECIE.map(pintar)}</div>
        </details>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="submit" className={`${boton} bg-teal-800 text-white hover:bg-teal-900`}>
            Calcular mi renta
          </button>
          <button
            type="button"
            onClick={() => rellenar(EJEMPLO)}
            className={`${boton} border border-stone-500 hover:bg-stone-100`}
          >
            Usar un ejemplo inventado
          </button>
          <button
            type="button"
            onClick={() => rellenar(FORMULARIO_VACIO)}
            className={`${boton} text-teal-900 underline`}
          >
            Borrar todo
          </button>
        </div>
        <p className="mt-4 text-sm text-stone-700">
          Tus datos no salen de este navegador ni se guardan.
        </p>
      </form>
      {resultado && <Resultado r={resultado} ref={tituloResultado} />}
    </>
  );
}
