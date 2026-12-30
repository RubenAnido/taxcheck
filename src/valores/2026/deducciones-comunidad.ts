import { leyDelBoe } from "../fuente";
import type { Fuente } from "../tipos";

export interface DeduccionesSinCalcular {
  /** Las que más gente puede tener, dichas en pocas palabras. */
  ejemplos: string[];
  fuente: Fuente;
}

/**
 * Deducciones propias de cada comunidad que la web aún no calcula. Solo sirven
 * para avisar: los requisitos y los importes están en docs/normas.
 */
export const deduccionesSinCalcular2026: Record<string, DeduccionesSinCalcular> = {
  andalucia: {
    ejemplos: [
      "nacimiento o adopción",
      "familia numerosa o monoparental",
      "alquiler o compra de la vivienda habitual",
      "idiomas e informática de los hijos",
      "gimnasio y deporte",
      "celiaquía",
    ],
    fuente: leyDelBoe("Ley 5/2021, de Andalucía", "BOE-A-2021-17915")("arts. 9 a 22 quater"),
  },
  aragon: {
    ejemplos: [
      "tercer hijo, o nacimiento en municipios pequeños",
      "guardería",
      "libros y material escolar",
      "tener 70 años o más",
      "seguros de salud",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2005, de Aragón", "BOA-d-2005-90006")("arts. 110-2 a 110-22"),
  },
  asturias: {
    ejemplos: [
      "cuidado de hijos de hasta 25 años",
      "familia numerosa o monoparental",
      "alquiler de la vivienda habitual",
      "centros de 0 a 3 años",
      "libros y material escolar",
      "gastos de jóvenes",
    ],
    fuente: leyDelBoe("Decreto Legislativo 2/2014, del Principado de Asturias", "BOE-A-2015-945")("arts. 3 a 14 novodecies"),
  },
  baleares: {
    ejemplos: [
      "nacimiento o adopción",
      "alquiler de la vivienda habitual",
      "subida de la hipoteca variable",
      "cuidado de menores de 6 años",
      "libros de texto e idiomas",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2014, de las Illes Balears", "BOE-A-2014-6925")("arts. 3 a 7 ter"),
  },
  canarias: {
    ejemplos: [
      "tener 65 años o más, o una discapacidad",
      "nacimiento o adopción",
      "familia numerosa o monoparental",
      "alquiler o compra de la vivienda habitual",
      "guardería y estudios de los hijos",
      "gastos de enfermedad, gafas y dentista",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2009, de Canarias", "BOC-j-2009-90008")("arts. 3 a 16 quinquies"),
  },
  cantabria: {
    ejemplos: [
      "nacimiento o adopción",
      "cuidado de menores de 3 años o mayores de 70",
      "alquiler de la vivienda habitual",
      "guardería",
      "gastos de enfermedad y deporte",
    ],
    fuente: leyDelBoe("Decreto Legislativo 62/2008, de Cantabria", "BOCT-c-2008-90028")("art. 2"),
  },
  "castilla-la-mancha": {
    ejemplos: [
      "nacimiento o adopción",
      "familia numerosa o monoparental",
      "tener más de 75 años",
      "alquiler de la vivienda habitual",
      "gastos de estudios de los hijos",
      "vivir en zona rural",
    ],
    fuente: leyDelBoe("Ley 8/2013, de Castilla-La Mancha", "BOE-A-2014-1368")("arts. 1 a 12 decies"),
  },
  "castilla-y-leon": {
    ejemplos: [
      "familia numerosa",
      "nacimiento o adopción",
      "cuidado de hijos menores de 4 años",
      "alquiler de jóvenes",
      "compra de vivienda de jóvenes en el medio rural",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2013, de Castilla y León", "BOCL-h-2013-90254")("arts. 3 a 9"),
  },
  cataluna: {
    ejemplos: [
      "tener que declarar por haber tenido varios pagadores",
      "nacimiento o adopción",
      "viudedad",
      "alquiler de la vivienda habitual",
      "vivienda habitual comprada antes de 2013",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2024, de Cataluña", "BOE-A-2024-6951")("arts. 612-1 a 613-1"),
  },
  "comunitat-valenciana": {
    ejemplos: [
      "nacimiento o adopción",
      "dos o más hijos con ingresos bajos",
      "familia numerosa o monoparental",
      "guardería y material escolar",
      "alquiler de la vivienda habitual",
      "gastos de salud y deporte",
    ],
    fuente: leyDelBoe("Ley 13/1997, de la Comunitat Valenciana", "BOE-A-1998-8202")("art. 4"),
  },
  extremadura: {
    ejemplos: [
      "nacimiento o adopción",
      "cuidado de hijos de hasta 14 años",
      "alquiler de la vivienda habitual",
      "material escolar",
      "vivienda en zona rural",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2018, de Extremadura", "BOE-A-2018-8159")("arts. 2 a 11 nonies"),
  },
  galicia: {
    ejemplos: [
      "familias con hijos",
      "nacimiento o adopción",
      "cuidado de hijos de hasta 3 años",
      "alquiler de la vivienda habitual",
      "libros y material escolar",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2011, de Galicia", "BOE-A-2011-18161")("art. 5"),
  },
  "la-rioja": {
    ejemplos: [
      "nacimiento o adopción",
      "escuela infantil",
      "alquiler o compra de vivienda de jóvenes",
      "luz, gas e internet de jóvenes emancipados",
      "deporte",
    ],
    fuente: leyDelBoe("Ley 10/2017, de La Rioja", "BOE-A-2017-13750")("art. 32"),
  },
  madrid: {
    ejemplos: [
      "nacimiento o adopción",
      "dos o más hijos con ingresos bajos",
      "alquiler de la vivienda habitual",
      "gastos educativos",
      "cuidado de padres o abuelos",
      "intereses de la hipoteca",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2010, de la Comunidad de Madrid", "BOCM-m-2010-90068")("arts. 4 a 17 bis"),
  },
  murcia: {
    ejemplos: [
      "nacimiento o adopción",
      "guardería",
      "alquiler de la vivienda habitual",
      "mujeres trabajadoras",
      "gafas y lentillas de menores de 12 años",
      "deporte",
    ],
    fuente: leyDelBoe("Decreto Legislativo 1/2010, de la Región de Murcia", "BOE-A-2011-10542")("art. 1"),
  },
};
