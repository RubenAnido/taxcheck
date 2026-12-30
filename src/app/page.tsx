import Link from "next/link";
import { Calculadora } from "./_componentes/Calculadora";

export default function Inicio() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <p className="font-bold text-teal-900">TaxCheck</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">¿Tu renta sale a pagar o a devolver?</h1>
      <p className="mt-3 text-lg">Te damos el resultado y te explicamos de dónde sale cada número.</p>

      <div className="mt-6 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4">
        <p>
          <strong>Versión de prueba.</strong> Calcula la renta de <strong>2026</strong>, la que se
          declara en 2027, si vivías en España y fuera del País Vasco, Navarra, Ceuta y Melilla.
        </p>
        <p className="mt-2">
          Aún no sirve para la declaración conjunta ni si eres autónomo. Tampoco si cobraste una
          pensión o una prestación pública que no sea el paro, como una baja pagada por la Seguridad
          Social, o si pagas pensión de alimentos a tus hijos.
        </p>
      </div>

      <Calculadora />

      <footer className="mt-16 border-t border-stone-300 pt-4 text-sm text-stone-700">
        TaxCheck no es una web oficial ni tiene relación con la Agencia Tributaria. Es gratuita y sin
        publicidad.{" "}
        <Link href="/privacidad" prefetch={false} className="underline">
          Privacidad
        </Link>
      </footer>
    </main>
  );
}
