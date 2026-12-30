// Descarga del BOE el texto literal de las normas de docs/normas/normas.json.
//   node scripts/normas.mjs             escribe docs/normas/textos/ y estado.json
//   node scripts/normas.mjs comprobar   avisa de lo que cambió desde entonces
// Solo consulta la API de datos abiertos del BOE. No envía ningún dato.
import { mkdir, readFile, writeFile } from "node:fs/promises";

const RAIZ = new URL("../docs/normas/", import.meta.url);
const API = "https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/";
/** Se guarda la redacción vigente en la fecha de devengo. */
const DEVENGO = "20261231";

const leerJson = async (nombre) => JSON.parse(await readFile(new URL(nombre, RAIZ), "utf8"));

async function descargar(id, parte) {
  const r = await fetch(`${API}${id}/${parte}`, {
    headers: { Accept: "application/xml" },
    signal: AbortSignal.timeout(60_000),
  });
  if (!r.ok) throw new Error(`${id}/${parte}: respuesta ${r.status}`);
  return r.text();
}

const ENTIDADES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const limpiar = (x) =>
  x
    .replace(/<[^>]+>/g, "")
    .replace(/&(#x?[\da-f]+|\w+);/gi, (todo, e) => {
      if (e[0] !== "#") return ENTIDADES[e] ?? todo;
      return String.fromCodePoint(e[1] === "x" ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    })
    .replace(/\s+/g, " ")
    .trim();
const atributo = (etiqueta, nombre) => etiqueta.match(new RegExp(`${nombre}="([^"]*)"`))?.[1] ?? "";
const campo = (xml, nombre) => limpiar(xml.match(new RegExp(`<${nombre}[^>]*>([^<]*)<`))?.[1] ?? "");

function tabla(xml) {
  const filas = [...xml.matchAll(/<tr[\s\S]*?<\/tr>/g)].map(([f]) =>
    [...f.matchAll(/<t[dh]\b[^>]*?(?:\/>|>([\s\S]*?)<\/t[dh]>)/g)].map((c) => limpiar(c[1] ?? "")),
  );
  const [cabeza, ...resto] = filas.filter((f) => f.length > 0);
  if (!cabeza) return "";
  const linea = (f) => `| ${f.join(" | ")} |`;
  return [linea(cabeza), `|${"---|".repeat(cabeza.length)}`, ...resto.map(linea)].join("\n");
}

/** Pasa a Markdown una redacción. Las notas históricas se quitan; los avisos, no. */
function redactar(xml) {
  const partes = [];
  for (const [trozo] of xml.matchAll(/<table[\s\S]*?<\/table>|<p\b[^>]*>[\s\S]*?<\/p>/g)) {
    if (trozo.startsWith("<table")) {
      partes.push(tabla(trozo));
      continue;
    }
    const texto = limpiar(trozo);
    const clase = atributo(trozo.slice(0, trozo.indexOf(">")), "class");
    if (texto === "") continue;
    if (clase.startsWith("nota_pie")) {
      if (/téngase en cuenta/i.test(texto)) partes.push(`> ${texto}`);
    } else if (clase === "articulo") partes.push(`### ${texto}`);
    else partes.push(texto);
  }
  return partes.join("\n\n");
}

function bloques(xml) {
  return [...xml.matchAll(/<bloque\b[^>]*>[\s\S]*?<\/bloque>/g)].map(([b]) => {
    const versiones = [...b.matchAll(/<version\b([^>]*)>([\s\S]*?)<\/version>/g)].map((v) => ({
      desde: atributo(v[1], "fecha_vigencia"),
      norma: atributo(v[1], "id_norma"),
      xml: v[2],
    }));
    const cabeza = b.slice(0, b.indexOf(">"));
    const vigente = versiones.filter((v) => v.desde <= DEVENGO).at(-1);
    return {
      id: atributo(cabeza, "id"),
      titulo: limpiar(atributo(cabeza, "titulo")),
      vigente,
      futura: versiones.at(-1) !== vigente ? versiones.at(-1) : undefined,
      inicio: limpiar((vigente ?? versiones.at(-1))?.xml ?? "").slice(0, 200),
    };
  });
}

function elegir(todos, norma) {
  if (norma.todo) return todos;
  if (norma.articulos) {
    const titulos = new Set([
      ...norma.articulos.map((a) => `artículo ${a}`),
      ...(norma.disposiciones ?? []).map((d) => `disposición ${d}`),
    ]);
    return todos.filter((b) => titulos.has(b.titulo.toLowerCase().replace(/\.$/, "")));
  }
  // Normas autonómicas: del título del IRPF al del siguiente impuesto.
  const esTitulo = (b) => /^(t[ií]tulo|cap[ií]tulo|secci[oó]n)/i.test(b.inicio);
  const desde = todos.findIndex((b) => esTitulo(b) && /renta de las personas f[ií]sicas/i.test(b.inicio));
  const hasta = todos.findIndex(
    (b, i) =>
      i > desde &&
      esTitulo(b) &&
      /impuestos? sobre (el patrimonio|sucesiones|transmisiones)|otros tributos cedidos/i.test(b.inicio),
  );
  const extra = new Set(norma.extra ?? []);
  return todos.filter((b, i) => extra.has(b.id) || (i >= desde && i < hasta));
}

const fecha = (f) => `${f.slice(6, 8)}-${f.slice(4, 6)}-${f.slice(0, 4)}`;

async function consultar(norma) {
  const [metadatos, analisis] = await Promise.all([
    descargar(norma.boe, "metadatos"),
    descargar(norma.boe, "analisis"),
  ]);
  const posteriores = [...analisis.matchAll(/<posterior>([\s\S]*?)<\/posterior>/g)].map(([p]) => ({
    id: campo(p, "id_norma"),
    texto: `${campo(p, "relacion")} ${campo(p, "texto")}`,
  }));
  return {
    titulo: campo(metadatos, "titulo"),
    actualizada: campo(metadatos, "fecha_actualizacion").slice(0, 8),
    consolidacion: campo(metadatos, "estado_consolidacion"),
    posteriores,
  };
}

/** Atiende las normas de tres en tres, para no cargar el servidor del BOE. */
async function porTandas(lista, tarea) {
  const salida = [];
  for (let i = 0; i < lista.length; i += 3) {
    salida.push(...(await Promise.all(lista.slice(i, i + 3).map(tarea))));
  }
  return salida;
}

async function escribir(normas) {
  await mkdir(new URL("textos/", RAIZ), { recursive: true });
  const estado = {};
  await porTandas(normas, async (norma) => {
    const [ficha, xml] = await Promise.all([consultar(norma), descargar(norma.boe, "texto")]);
    const elegidos = elegir(bloques(xml), norma).filter((b) => b.vigente);
    if (elegidos.length === 0) throw new Error(`${norma.id}: no se encontró ningún artículo`);
    const recogidas = new Set([...xml.matchAll(/id_norma="([^"]+)"/g)].map((m) => m[1]));
    const pendientes = ficha.posteriores.filter(
      (p) => /-202[5-9]-/.test(p.id) && !recogidas.has(p.id),
    );
    const cuerpo = elegidos.map((b) => {
      const aviso = b.futura
        ? `\n\n> **Cambia el ${fecha(b.futura.desde)}** (${b.futura.norma}). Aquí está la redacción anterior.`
        : "";
      return `<!-- ${b.id} · vigente desde ${fecha(b.vigente.desde)} · ${b.vigente.norma} -->${aviso}\n\n${redactar(b.vigente.xml)}`;
    });
    await writeFile(
      new URL(`textos/${norma.id}.md`, RAIZ),
      [
        `# ${norma.nombre}: texto literal`,
        `**Fichero generado.** No lo edites: se rehace con \`npm run normas\`.`,
        `- Norma: [${ficha.titulo}](https://www.boe.es/buscar/act.php?id=${norma.boe})`,
        `- Redacción vigente el ${fecha(DEVENGO)}`,
        `- Última actualización en el BOE: ${fecha(ficha.actualizada)} (${ficha.consolidacion})`,
        ...(pendientes.length > 0
          ? ["\n**Cambios que el texto del BOE no recoge todavía:**\n", ...pendientes.map((p) => `- ${p.id}: ${p.texto}`)]
          : []),
        "",
        ...cuerpo.flatMap((c) => [c, ""]),
      ].join("\n"),
    );
    estado[norma.id] = {
      boe: norma.boe,
      actualizada: ficha.actualizada,
      posteriores: ficha.posteriores.map((p) => p.id).sort(),
    };
    console.log(`${norma.id}: ${elegidos.length} bloques, ${pendientes.length} cambios sin recoger`);
  });
  const ordenado = Object.fromEntries(normas.map((n) => [n.id, estado[n.id]]));
  await writeFile(new URL("estado.json", RAIZ), `${JSON.stringify(ordenado, null, 2)}\n`);
}

async function comprobar(normas) {
  const antes = await leerJson("estado.json");
  const cambios = (
    await porTandas(normas, async (norma) => {
      const ahora = await consultar(norma);
      const previo = antes[norma.id];
      if (!previo) return `${norma.nombre}: sin descargar`;
      const nuevas = ahora.posteriores.filter((p) => !previo.posteriores.includes(p.id));
      if (nuevas.length > 0) {
        return `${norma.nombre}:\n${nuevas.map((p) => `  ${p.id}: ${p.texto}`).join("\n")}`;
      }
      return ahora.actualizada !== previo.actualizada
        ? `${norma.nombre}: texto actualizado el ${fecha(ahora.actualizada)}`
        : null;
    })
  ).filter((c) => c !== null);
  console.log(cambios.length === 0 ? "Sin cambios." : `Hay cambios:\n${cambios.join("\n")}`);
  if (cambios.length > 0) process.exitCode = 1;
}

const normas = await leerJson("normas.json");
await (process.argv[2] === "comprobar" ? comprobar(normas) : escribir(normas));
