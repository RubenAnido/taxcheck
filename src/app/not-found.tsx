import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada | TaxCheck" };

export default function NoEncontrada() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:py-14">
      <h1 className="text-3xl font-bold sm:text-4xl">Esta página no existe</h1>
      <p className="mt-3 text-lg">
        Puede que la dirección esté mal escrita.{" "}
        <Link href="/" prefetch={false} className="font-bold text-teal-900 underline">
          Calcular mi renta
        </Link>
      </p>
    </main>
  );
}
