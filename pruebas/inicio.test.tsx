import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import Inicio from "@/app/page";

it("la portada avisa de que no es una web oficial", () => {
  expect(renderToStaticMarkup(<Inicio />)).toContain("no es una web oficial");
});
