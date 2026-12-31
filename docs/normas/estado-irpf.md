# Estado: IRPF

- **Norma:** Ley 35/2006 ([BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764), [texto literal](textos/estado-irpf.md)). Reglamento: Real Decreto 439/2007 ([texto literal](textos/estado-reglamento-irpf.md)).
- **Comprobado:** 30-12-2026, para el ejercicio 2026.
- Lo que la calculadora ya usa (gastos, reducción del trabajo, escala, mínimo personal e hijos, deducción por SMI y obligación de declarar) está en [src/valores/2026/estado.ts](../../src/valores/2026/estado.ts) con su artículo.

## Alquiler de vivienda habitual (art. 68.6)

| Base imponible | Deducción |
|---|---|
| Hasta 23.007,20 | 10 % de lo pagado, sobre un máximo de 11.630 (hasta 1.163) |
| De 23.007,20 a 33.007,20 | 10 %, sobre un máximo de 11.630 − 1,163 × (base − 23.007,20) |
| 33.007,20 o más | Nada |

- **Condición:** durante al menos medio año, nadie de la unidad familiar puede ser dueño del todo de otra vivienda a menos de 50 km, salvo que una resolución impida usarla.
- **Solo baja la parte estatal** (art. 67.1.a) y no puede dejarla negativa.
- **Incompatible** con la deducción antigua por la misma vivienda (disp. transitoria 15.ª, contratos anteriores a 2015).
- **Origen:** Real Decreto-ley 29/2026 ([BOE-A-2026-20823](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-20823)), en vigor desde el 08-10-2026 y convalidado el 12-11-2026 ([BOE-A-2026-23755](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-23755)).
- **Duda abierta:** el decreto tiene efectos «desde la entrada en vigor» y la ley habla de lo pagado «en el período impositivo». No dice si cuentan los alquileres de enero a septiembre de 2026, y no he encontrado criterio de Hacienda. Por eso la web debe enseñar el importe aparte, sin sumarlo al resultado.

## Maternidad (art. 81)

- **Hasta 1.200 al año por hijo menor de 3 años**, por meses (100 al mes). Cuenta entero el mes del nacimiento y no cuenta el del tercer cumpleaños ([manual de Hacienda](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c18-cuota-liquida-resultante-autoliquidacion/resultado-declaracion/deduccion-maternidad-incremento-adicional-gastos-custodia/deduccion-maternidad/cuantia-limite-deduccion.html)).
- **Quién:** la madre que cobraba paro al nacer el hijo, o que está o ha estado después de alta con al menos 30 días cotizados. El padre o tutor, solo si la madre falta o tiene la custodia exclusiva.
- Si el derecho nace por un alta posterior al nacimiento: +150 el mes en que cumple los 30 días.
- No cuentan los meses en que se cobre el complemento para la infancia del ingreso mínimo vital.
- **Guardería autorizada: hasta 1.000 más**, por meses completos y sin pasar de lo pagado. El año del tercer cumpleaños cuenta de enero a agosto, sea cual sea el mes en que los cumpla: así lo hace el simulador de 2025.
- Puede cobrarse por adelantado; entonces no se resta en la declaración.
- **Se resta al final** (cuota diferencial), así que Hacienda la paga aunque no quede impuesto.

## Familia numerosa y discapacidad a cargo (art. 81 bis)

| Situación | Hasta, al año |
|---|---:|
| Descendiente con discapacidad | 1.200 cada uno |
| Ascendiente con discapacidad | 1.200 cada uno |
| Familia numerosa general | 1.200 |
| Familia numerosa especial | 2.400 |
| Cada hijo por encima del mínimo de su categoría | 600 |
| Progenitor solo con dos hijos, sin pensión de alimentos | 1.200 |
| Cónyuge con discapacidad y rentas ≤ 8.000 | 1.200 |

- **Quién:** personas de alta en la Seguridad Social, o que cobren paro o pensión.
- Por meses. Para quien trabaja, el tope de cada una es lo cotizado en el año; no afecta al aumento por categoría especial ni a los 600 por hijo.
- Se reparte entre quienes tengan derecho; puede cederse a uno. También se resta al final y puede cobrarse por adelantado.

## Ascendientes (arts. 59 y 61)

- **1.150** por cada uno mayor de 65 años, o con discapacidad a cualquier edad; **+1.400** si pasa de 75.
- Convivir al menos medio año, rentas ≤ 8.000 y que no declare más de 1.800. Se reparte entre los hijos con derecho.

## Discapacidad (art. 60)

- **3.000** desde el 33 %; **9.000** desde el 65 %. **+3.000** por asistencia: ayuda de terceros, movilidad reducida o grado desde el 65 %.
- Igual para el contribuyente y para cada ascendiente o descendiente con derecho a mínimo.
- Una pensión de incapacidad permanente total, absoluta o gran invalidez equivale al 33 %.
- Además, quien trabaja y tiene discapacidad resta más gastos (art. 19.2.f): ver texto literal.

## Declaración conjunta (arts. 82 a 84)

- **Matrimonio** (con sus hijos menores): la base baja **3.400**.
- **Progenitor solo con sus hijos:** baja **2.150**, salvo que conviva con el otro progenitor.
- Las parejas de hecho no pueden declarar juntas; uno de los dos sí puede hacerlo con los hijos.
- El mínimo del contribuyente es uno solo (5.550), no uno por cónyuge. Los límites de renta no se duplican salvo que la norma lo diga.
- Se suman las rentas de todos. Suele convenir cuando uno gana poco o nada.
- Cuenta la familia que exista el 31 de diciembre.

## Ahorro (arts. 46, 66 y 76)

Intereses, dividendos y ventas de fondos, acciones o inmuebles. La mitad va al Estado y la otra mitad a la comunidad, con la misma escala:

| Desde | Tipo total |
|---:|---:|
| 0 | 19 % |
| 6.000 | 21 % |
| 50.000 | 23 % |
| 200.000 | 27 % |
| 300.000 | 30 % |

El mínimo personal que no se agota en la base general se aplica aquí.

**Pérdidas al vender (art. 49):** se restan de las ganancias; lo que sobre, de los intereses y dividendos con el tope del 25 %. El resto vale para los cuatro años siguientes. No cuenta la pérdida si se recompra lo mismo en los dos meses de antes o de después; un año si no cotiza (art. 33.5).

## Otras deducciones estatales (art. 68)

- **Empresas nuevas:** 50 %, base máxima 100.000. No sobre lo que ya deduzca la comunidad.
- **Donativos:** los de la Ley 49/2002 (no descargada); 10 % a otras fundaciones y asociaciones de utilidad pública; 20 % a partidos, base máxima 600. Base ≤ 10 % de la base liquidable.
- **Ceuta y Melilla:** 60 % de la cuota que corresponda a lo ganado allí.
- **Vivienda comprada antes de 2013:** régimen transitorio (disp. transitoria 18.ª).
