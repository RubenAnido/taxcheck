"use client";

import { useRef, useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import {
  FORMULARIO_VACIO,
  idCampo,
  idHijo,
  MATERNIDAD_VACIA,
  leerFormulario,
  pagadorVacio,
  type Errores,
  type Formulario,
  type HijoEscrito,
  type PagadorEscrito,
} from "@/entrada/renta";
import { calcularAlquiler, type ResultadoAlquiler } from "@/motor/alquiler";
import { calcularRenta, type ResultadoRenta } from "@/motor/renta";
import { calcularReparto, type Reparto } from "@/motor/reparto";
import { alquiler2026 } from "@/valores/2026/alquiler";
import { comunidad2026, comunidades2026 } from "@/valores/2026/comunidades";
import { cotizacion2026 } from "@/valores/2026/cotizacion";
import { deduccionesSinCalcular2026 } from "@/valores/2026/deducciones-comunidad";
import { estado2026 } from "@/valores/2026/estado";
import type { ValoresComunidad } from "@/valores/tipos";
import { Ahorro, Ventas } from "./Ahorro";
import { AhorroPorAlquiler, Alquiler } from "./Alquiler";
import { Campo } from "./Campo";
import { Comunidad, DeduccionesComunidad } from "./Comunidad";
import { Hijos } from "./Hijos";
import { Pagador } from "./Pagador";
import { Resultado } from "./Resultado";
import { AvisoSituaciones, Situaciones } from "./Situaciones";

const EJEMPLO: Formulario = {
  ...FORMULARIO_VACIO,
  comunidad: "madrid",
  nacimiento: "1985",
  pagadores: [
    {
      ...pagadorVacio(0),
      dinerario: "30.000,00",
      seguridadSocial: "1.950,00",
      retencion: "4.900,00",
    },
  ],
};

const EJEMPLO_CON_HIJOS: Formulario = {
  ...EJEMPLO,
  hijos: [
    { clave: 0, nacimiento: "2017", reparto: "mitad", maternidad: MATERNIDAD_VACIA },
    {
      clave: 1,
      nacimiento: "2025",
      reparto: "mitad",
      maternidad: { ...MATERNIDAD_VACIA, aplica: true, mesNacimiento: "5" },
    },
  ],
};

const EJEMPLO_CON_PARO: Formulario = {
  ...EJEMPLO,
  pagadores: [
    {
      ...pagadorVacio(0),
      dinerario: "18.000,00",
      seguridadSocial: "1.170,00",
      retencion: "900,00",
    },
    { ...pagadorVacio(1, "paro"), dinerario: "5.000,00", seguridadSocial: "235,00", retencion: "0" },
  ],
};

const EJEMPLO_CON_AHORRO: Formulario = {
  ...EJEMPLO,
  ahorro: { intereses: "600,00", dividendos: "1.200,00", gastos: "30,00", retencion: "342,00" },
  ventas: {
    gananciasFondos: "1.000,00",
    gananciasOtras: "",
    perdidas: "1.400,00",
    perdidasAnteriores: "",
    retencion: "190,00",
  },
};

interface Calculado {
  comunidad: ValoresComunidad;
  renta: ResultadoRenta;
  reparto: Reparto;
  alquiler: ResultadoAlquiler | null;
}

const DUDA_ALQUILER = alquiler2026.dudaDesde ?? "";

export function Calculadora() {
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [resultado, setResultado] = useState<Calculado | null>(null);
  const tituloResultado = useRef<HTMLHeadingElement>(null);
  const botonHijo = useRef<HTMLButtonElement>(null);
  const botonAnadir = useRef<HTMLButtonElement>(null);

  // Al cambiar un dato se retira el resultado: ya no correspondería a lo escrito.
  const cambiar = (nuevo: Formulario, campo?: string) => {
    setFormulario(nuevo);
    setErrores((antes) => {
      const quedan = { ...antes };
      if (campo) delete quedan[campo];
      return quedan;
    });
    setResultado(null);
  };

  const cambiarPagador = (clave: number, cambios: Partial<PagadorEscrito>, campo?: string) =>
    cambiar(
      {
        ...formulario,
        pagadores: formulario.pagadores.map((p) => (p.clave === clave ? { ...p, ...cambios } : p)),
      },
      campo,
    );

  const anadir = () => {
    const clave = Math.max(...formulario.pagadores.map((p) => p.clave)) + 1;
    flushSync(() =>
      cambiar({ ...formulario, pagadores: [...formulario.pagadores, pagadorVacio(clave)] }),
    );
    document.getElementById(idCampo(clave, "dinerario"))?.focus();
  };

  const quitar = (clave: number) => {
    flushSync(() => {
      cambiar({
        ...formulario,
        pagadores: formulario.pagadores.filter((p) => p.clave !== clave),
      });
    });
    botonAnadir.current?.focus();
  };

  const anadirHijo = () => {
    const clave = Math.max(-1, ...formulario.hijos.map((h) => h.clave)) + 1;
    const nuevo: HijoEscrito = {
      clave,
      nacimiento: "",
      reparto: "mitad",
      maternidad: MATERNIDAD_VACIA,
    };
    flushSync(() => cambiar({ ...formulario, hijos: [...formulario.hijos, nuevo] }));
    document.getElementById(idHijo(clave))?.focus();
  };

  const quitarHijo = (clave: number) => {
    flushSync(() =>
      cambiar(
        { ...formulario, hijos: formulario.hijos.filter((h) => h.clave !== clave) },
        idHijo(clave),
      ),
    );
    botonHijo.current?.focus();
  };

  const rellenar = (nuevo: Formulario) => {
    setFormulario(nuevo);
    setErrores({});
    setResultado(null);
  };

  const calcular = (evento: FormEvent) => {
    evento.preventDefault();
    const leido = leerFormulario(formulario, estado2026);
    if ("errores" in leido) {
      flushSync(() => {
        setErrores(leido.errores);
        setResultado(null);
      });
      // El orden de los errores es el de los campos en la pantalla.
      const primero = Object.keys(leido.errores)[0];
      if (primero) document.getElementById(primero)?.focus();
      return;
    }
    flushSync(() => {
      setErrores({});
      const comunidad = comunidad2026(leido.comunidad);
      const renta = calcularRenta(leido.datos, estado2026, comunidad);
      setResultado({
        comunidad,
        renta,
        reparto: calcularReparto(leido.datos, renta, cotizacion2026),
        alquiler: leido.alquiler && calcularAlquiler(leido.alquiler, renta, alquiler2026),
      });
    });
    tituloResultado.current?.focus();
  };

  const boton =
    "rounded-md px-5 py-3 font-semibold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-teal-700";
  const secundario = `${boton} border border-stone-500 hover:bg-stone-100`;

  return (
    <>
      <form onSubmit={calcular} noValidate className="mt-8">
        <h2 className="text-2xl font-bold">Tus datos de {estado2026.ejercicio}</h2>
        <p className="mt-1">
          Están en el certificado de retenciones que te da cada pagador antes de la campaña de la
          renta. Si aún no lo tienes, suma tus nóminas del año, con las pagas extra.
        </p>
        <div className="mt-6 space-y-7">
          <Comunidad
            ejercicio={estado2026.ejercicio}
            opciones={comunidades2026}
            valor={formulario.comunidad}
            error={errores.comunidad}
            alCambiar={(comunidad) => cambiar({ ...formulario, comunidad }, "comunidad")}
          />
          <Campo
            id="nacimiento"
            etiqueta="Año de nacimiento"
            ayuda="Desde los 65 años se paga menos."
            valor={formulario.nacimiento}
            error={errores.nacimiento}
            alCambiar={(nacimiento) => cambiar({ ...formulario, nacimiento }, "nacimiento")}
          />
        </div>

        <Hijos
          hijos={formulario.hijos}
          ejercicio={estado2026.ejercicio}
          maternidadHasta={estado2026.maternidad.menorDe}
          requisitos={estado2026.requisitosHijos}
          errores={errores}
          ref={botonHijo}
          claseBoton={secundario}
          alAnadir={anadirHijo}
          alQuitar={quitarHijo}
          alCambiar={(clave, cambios, campo) =>
            cambiar(
              {
                ...formulario,
                hijos: formulario.hijos.map((h) => (h.clave === clave ? { ...h, ...cambios } : h)),
              },
              campo,
            )
          }
        />

        {formulario.pagadores.map((p, i) => (
          <Pagador
            key={p.clave}
            pagador={p}
            numero={i + 1}
            errores={errores}
            alCambiar={(cambios, campo) => cambiarPagador(p.clave, cambios, campo)}
            alQuitar={formulario.pagadores.length > 1 ? () => quitar(p.clave) : undefined}
          />
        ))}
        <button ref={botonAnadir} type="button" onClick={anadir} className={`${secundario} mt-4`}>
          + Añadir otra empresa o el paro
        </button>

        <Ahorro
          ahorro={formulario.ahorro}
          errores={errores}
          alCambiar={(cambios, campo) =>
            cambiar({ ...formulario, ahorro: { ...formulario.ahorro, ...cambios } }, campo)
          }
        />

        <Ventas
          ejercicio={estado2026.ejercicio}
          ventas={formulario.ventas}
          errores={errores}
          alCambiar={(cambios, campo) =>
            cambiar({ ...formulario, ventas: { ...formulario.ventas, ...cambios } }, campo)
          }
        />

        <Alquiler
          alquiler={formulario.alquiler}
          dudaDesde={DUDA_ALQUILER}
          errores={errores}
          alCambiar={(cambios, campo) =>
            cambiar({ ...formulario, alquiler: { ...formulario.alquiler, ...cambios } }, campo)
          }
        />

        <Situaciones
          ejercicio={estado2026.ejercicio}
          marcadas={formulario.situaciones}
          alCambiar={(situaciones) => cambiar({ ...formulario, situaciones })}
        />

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <button type="submit" className={`${boton} bg-teal-800 text-white hover:bg-teal-900`}>
            Calcular mi renta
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
          Tus datos no salen de este navegador ni se guardan.{" "}
          <Link href="/privacidad" prefetch={false} className="underline">
            Privacidad
          </Link>
        </p>
        <p className="mt-6">¿Solo quieres ver cómo funciona? Usa un ejemplo inventado:</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="button" onClick={() => rellenar(EJEMPLO)} className={secundario}>
            Una empresa
          </button>
          <button type="button" onClick={() => rellenar(EJEMPLO_CON_HIJOS)} className={secundario}>
            Una empresa y dos hijos
          </button>
          <button type="button" onClick={() => rellenar(EJEMPLO_CON_PARO)} className={secundario}>
            Una empresa y paro
          </button>
          <button type="button" onClick={() => rellenar(EJEMPLO_CON_AHORRO)} className={secundario}>
            Una empresa y ahorros
          </button>
        </div>
      </form>
      {resultado && (
        <Resultado r={resultado.renta} reparto={resultado.reparto} ref={tituloResultado}>
          <AvisoSituaciones marcadas={formulario.situaciones} />
          <DeduccionesComunidad
            enFrase={resultado.comunidad.enFrase}
            deducciones={deduccionesSinCalcular2026[resultado.comunidad.id]!}
          />
          {resultado.alquiler && (
            <AhorroPorAlquiler a={resultado.alquiler} dudaDesde={DUDA_ALQUILER} />
          )}
        </Resultado>
      )}
    </>
  );
}
