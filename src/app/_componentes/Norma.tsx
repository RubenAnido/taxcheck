import type { Fuente } from "@/valores/tipos";

const fecha = (iso: string) => iso.split("-").reverse().join("-");

export function Norma({ fuente }: { fuente: Fuente }) {
  return (
    <>
      <a href={fuente.enlace} rel="noreferrer" className="text-teal-900 underline">
        {fuente.norma}
      </a>{" "}
      <span className="text-stone-600">
        (comprobado el <span className="whitespace-nowrap">{fecha(fuente.comprobado)}</span>)
      </span>
    </>
  );
}
