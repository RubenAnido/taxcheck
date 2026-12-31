import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AvisoSituaciones } from "@/app/_componentes/Situaciones";
import { Pagador } from "@/app/_componentes/Pagador";
import Privacidad from "@/app/privacidad/page";
import { pagadorVacio } from "@/entrada/renta";
import { SITUACIONES } from "@/entrada/situaciones";

describe("lo que aún no se calcula", () => {
  it("sin nada marcado no hay aviso", () => {
    expect(renderToStaticMarkup(<AvisoSituaciones marcadas={[]} />)).toBe("");
  });

  it("dice hacia dónde puede cambiar el resultado", () => {
    const html = renderToStaticMarkup(<AvisoSituaciones marcadas={["donativos", "alquilar"]} />);
    expect(html).toContain("Seguramente te sale mejor");
    expect(html).toContain("Seguramente te sale peor");
    expect(html).not.toContain("mejor o peor");
  });

  it("cada situación tiene su identificador y su porqué", () => {
    expect(new Set(SITUACIONES.map((s) => s.id)).size).toBe(SITUACIONES.length);
    for (const s of SITUACIONES) expect(s.porQue, s.id).toMatch(/\.$/);
  });
});

describe("el préstamo de la empresa", () => {
  const pintar = (tipo: "empresa" | "paro") =>
    renderToStaticMarkup(
      <Pagador pagador={{ ...pagadorVacio(0), tipo }} numero={1} errores={{}} alCambiar={() => {}} />,
    ).replace(/\s+/g, " ");

  it("se nombra en la especie y avisa de lo que pasa si se deja vacía", () => {
    const html = pintar("empresa");
    expect(html).toContain("préstamo, hipoteca o anticipo de mi empresa");
    expect(html).toContain("certificado de retenciones");
    expect(html).toContain("mejor de lo real");
  });

  it("con el paro no aparece", () => {
    expect(pintar("paro")).not.toContain("préstamo");
  });
});

it("la página de privacidad cuenta lo que ve el alojamiento", () => {
  expect(renderToStaticMarkup(<Privacidad />)).toContain("dirección IP");
});
