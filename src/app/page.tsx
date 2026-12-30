import { Calculadora } from "./_componentes/Calculadora";

export default function Inicio() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <p className="font-bold text-teal-900">TaxCheck</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">¿Tu renta sale a pagar o a devolver?</h1>
      <p className="mt-3 text-lg">Te damos el resultado y te explicamos de dónde sale cada número.</p>

      <div className="mt-6 rounded-lg border-l-4 border-amber-600 bg-amber-50 p-4">
        <p>
          <strong>Versión de prueba.</strong> Solo calcula la renta de <strong>2025</strong> en la{" "}
          <strong>Comunidad de Madrid</strong>. La de 2026 llegará después.
        </p>
        <p className="mt-2">
          Aún no sirve si tienes hijos, más de un pagador, discapacidad, otros ingresos, plan de
          pensiones o deducciones, ni para la declaración conjunta.
        </p>
      </div>

      <Calculadora />

      <footer className="mt-16 border-t border-stone-300 pt-4 text-sm text-stone-700">
        TaxCheck no es una web oficial ni tiene relación con la Agencia Tributaria.
      </footer>
    </main>
  );
}
