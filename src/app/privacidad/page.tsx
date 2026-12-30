import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacidad | TaxCheck",
  description: "Qué pasa con los datos que escribes en TaxCheck.",
};

export default function Privacidad() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <p>
        <Link
          href="/"
          prefetch={false}
          className="font-bold text-teal-900 underline focus-visible:outline-3 focus-visible:outline-teal-700"
        >
          Volver a TaxCheck
        </Link>
      </p>
      <h1 className="mt-4 text-3xl font-bold sm:text-4xl">Tus datos no salen de tu navegador</h1>
      <p className="mt-3 text-lg">
        La cuenta se hace en tu móvil o en tu ordenador. No recibimos ni guardamos lo que escribes.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Qué pasa con lo que escribes</h2>
      <ul className="mt-2 list-disc space-y-2 pl-5">
        <li>Al calcular no se envía nada por internet.</li>
        <li>No se guarda: si cierras o recargas la página, se borra.</li>
        <li>No aparece en la dirección de la página.</li>
        <li>No hace falta registrarse ni dar tu nombre o tu DNI.</li>
      </ul>

      <h2 className="mt-8 text-2xl font-bold">Qué no usamos</h2>
      <p className="mt-2">
        No hay cookies, publicidad, estadísticas de visitas ni contenido de otras empresas.
      </p>

      <h2 className="mt-8 text-2xl font-bold">Qué ve quien aloja la web</h2>
      <p className="mt-2">
        Como en cualquier web, la empresa que la aloja recibe tu dirección IP y la página que pides.
        Nunca los datos que escribes. Si pulsas el enlace de una norma, sales a otra web, con sus
        propias reglas.
      </p>
    </main>
  );
}
