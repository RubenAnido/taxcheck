import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const PROHIBIDO: [string, RegExp][] = [
  ["depende de las pantallas", /from\s+["'](react|next|@\/app|.*\/app\/)/],
  ["usa la fecha del equipo", /\bnew Date\(\s*\)|\bDate\.now\b/],
  ["usa el azar", /\bMath\.random\b/],
  ["usa la red", /\bfetch\(|\bXMLHttpRequest\b/],
];

function problemas(codigo: string): string[] {
  return PROHIBIDO.filter(([, patron]) => patron.test(codigo)).map(([p]) => p);
}

describe("el motor es independiente", () => {
  it("la comprobación detecta lo prohibido", () => {
    expect(problemas('import { useState } from "react"')).toHaveLength(1);
    expect(problemas("const hoy = new Date()")).toHaveLength(1);
    expect(problemas("const nacimiento = new Date(2026, 0, 1)")).toEqual([]);
  });

  it("ningún fichero de src/motor incumple las reglas", () => {
    const ficheros = readdirSync("src/motor", { recursive: true, encoding: "utf8" });
    for (const fichero of ficheros.filter((f) => /\.tsx?$/.test(f))) {
      expect(problemas(readFileSync(join("src/motor", fichero), "utf8")), fichero).toEqual([]);
    }
  });
});
