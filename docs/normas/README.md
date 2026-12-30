# Normas

Lo que dicen las leyes sobre la renta y la nómina de 2026, resumido y con su texto literal.

**Importante:** estas fichas son notas de trabajo. Un importe solo pasa a la web después de contrastarlo con el simulador oficial. Si una ficha y la ley no coinciden, manda la ley.

| Fichero | Qué es |
|---|---|
| Fichas (`*.md` de esta carpeta) | Resumen escrito a mano: escala, mínimos, deducciones y dudas |
| [textos/](textos/) | Texto literal descargado del BOE. No se edita |
| [normas.json](normas.json) | Qué leyes y artículos se descargan |
| [estado.json](estado.json) | Versión de cada ley en la última descarga |

`npm run normas comprobar` avisa si el BOE ha cambiado alguna ley. `npm run normas` las vuelve a descargar.

## Fichas

- **Estado:** [IRPF](estado-irpf.md) · [Seguridad Social 2026](seguridad-social-2026.md)
- **Comunidades:** [Andalucía](andalucia.md) · [Aragón](aragon.md) · [Asturias](asturias.md) · [Illes Balears](baleares.md) · [Canarias](canarias.md) · [Cantabria](cantabria.md) · [Castilla-La Mancha](castilla-la-mancha.md) · [Castilla y León](castilla-y-leon.md) · [Cataluña](cataluna.md) · [Comunitat Valenciana](comunitat-valenciana.md) · [Extremadura](extremadura.md) · [Galicia](galicia.md) · [La Rioja](la-rioja.md) · [Madrid](madrid.md) · [Murcia](murcia.md)

Fuera por ahora: País Vasco y Navarra (tienen su propio impuesto), Ceuta y Melilla, autónomos, IVA y sucesiones.

## Cómo leerlas

- **«30.000 / 50.000»:** límite en declaración individual / conjunta.
- **«600 / 750 / 900»:** primer, segundo, y tercer hijo y siguientes, cuando la ficha lo indica.
- **Base imponible:** en un sueldo, el bruto menos la cotización, los gastos y la reducción del trabajo. **Base liquidable:** la anterior menos otras reducciones, como el plan de pensiones o la declaración conjunta.
- **Cuota previa:** lo que ya se paga por los tramos anteriores.

## Leyes recientes que el BOE no ha incorporado

Leídas en su boletín oficial el 30-12-2026.

| Ley | ¿Cambia la renta de 2026? |
|---|---|
| **Castilla-La Mancha, Ley 10/2026** | **Sí:** sube límites y añade deducciones |
| Madrid, Ley 12/2026 | No, rige desde 2027 |
| Aragón, Ley 1/2026 | No, rige desde 2027 |
| Castilla y León, Ley 1/2026 | No, rige desde 2027 |
| Canarias, DL 5/2026 | No, es de otro impuesto |
| Comunitat Valenciana, DL 1, 2 y 4/2026 | Los dos primeros ya están en el texto; el 4 es de otro impuesto |

## Dudas abiertas

- **Alquiler estatal:** no está claro si cuentan los pagos de enero a septiembre de 2026.
- **Simulador oficial:** solo existe el de 2025. Lo que cambia en 2026 no se puede contrastar hasta que salga el nuevo.
- Las dudas de cada comunidad están al final de su ficha.
