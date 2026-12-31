# TaxCheck: requisitos de la fase 1 (nómina y renta)

**Estado:** aprobado el 30-12-2026. Normas consultadas ese mismo día.

## 1. Qué es y para quién

TaxCheck es una web gratuita que calcula la nómina y la declaración de la renta de una persona asalariada en España y **explica de dónde sale cada número**.

Al terminar la fase 1, una persona podrá responder a estas preguntas:

1. ¿La declaración me saldrá a pagar o a devolver, y por qué?
2. ¿Cuánto cobraré cada mes, y por qué unos meses cobro menos?
3. ¿Qué me descuentan, en qué se basa y qué norma lo dice?
4. ¿Cuánto pone la empresa además de mi sueldo, y a dónde va cada euro?
5. ¿Qué cambia si me suben el sueldo, cambio de empresa o tengo un hijo?

## 2. Qué entra y qué no

| Entra en la fase 1 | No entra |
|---|---|
| Asalariados del Régimen General | Autónomos, funcionarios de mutualidad, empleados de hogar, sector agrario, artistas |
| Las 15 comunidades de régimen común, Ceuta y Melilla | País Vasco y Navarra (fase 4) |
| Sueldo, pagas extra, bonus, cambios de sueldo, atrasos | Hipoteca o anticipo de empleado, permiso por nacimiento, despido y cálculo del paro (fase 2). El paro ya cobrado sí se puede declarar como un pagador más |
| Varios pagadores, a la vez o uno tras otro | Venta de una casa, ingresos por alquilar y planes de pensiones (fase 3) |
| Hijos, ascendientes, edad y discapacidad | Deducciones autonómicas (fase 3) |
| Intereses, dividendos y ventas de acciones, fondos y criptomonedas | Deducciones poco frecuentes |
| Deducción estatal por el alquiler de la vivienda habitual | Hipoteca con la antigua deducción por vivienda |
| Seguro médico y otras retribuciones en especie sencillas | Residentes en el extranjero y regímenes especiales |
| Declaración individual y conjunta | Presentar la declaración |

Si alguien está en un caso que no entra, la web lo dirá **antes** de dar un resultado. En especial:

- **Deducciones autonómicas:** avisará de que el resultado real puede ser mejor.
- **Isla de La Palma:** tuvo en 2026 un régimen parecido al de Ceuta y Melilla, solo con efecto en las retenciones desde el 10 de septiembre. No se calcula en la fase 1.

## 3. Enfoque explicativo

Explicar es tan importante como calcular. Quien use TaxCheck debe entender el resultado sin saber de impuestos.

### Cada número se puede abrir

Al pulsar un importe se ve siempre lo mismo, en este orden:

1. **Qué es,** en una frase.
2. **La cuenta,** con los datos de la persona, no con un ejemplo.
3. **Por qué se aplica** en su caso, o por qué no.
4. **Quién lo paga y quién lo recibe.**
5. **La norma,** con su enlace y la fecha en que se comprobó.

### De dónde sale cada deducción

- Se distinguen tres cosas que se suelen confundir: **gastos y reducciones** (bajan los ingresos sobre los que se calcula), **mínimo personal y familiar** (deja una parte sin tributar) y **deducciones** (se restan del impuesto).
- De cada una se dice cuánto ahorra en euros de impuesto, no solo su importe.
- Se dice si la aprueba el Estado o la comunidad, y si baja la parte de uno, de otra o de las dos.
- También se ven las que no se aplican y el motivo: «Tu sueldo supera el límite de 20.048,45 €».

### Qué paga la empresa y qué pagas tú

Dos columnas, una por cada parte, con el tipo y el importe. Tipos de 2026, con contrato indefinido:

| Concepto | Empresa | Trabajador | Para qué sirve |
|---|---|---|---|
| Contingencias comunes | 23,60 % | 4,70 % | Pensiones, bajas y permisos por nacimiento |
| Desempleo | 5,50 % | 1,55 % | El paro |
| Formación profesional | 0,60 % | 0,10 % | Cursos para trabajadores |
| Fogasa | 0,20 % | Nada | Salarios e indemnizaciones si la empresa no puede pagar |
| MEI | 0,75 % | 0,15 % | Reserva para las pensiones |
| **Total** | **30,65 %** | **6,50 %** | |
| Accidentes de trabajo | Según la actividad | Nada | Accidentes y enfermedades profesionales |
| Solidaridad, solo por encima del tope | 0,96 % a 1,22 % | 0,19 % a 0,24 % | Pensiones |

*Ejemplo inventado:* con 30.000 € brutos, por debajo del tope todos los meses, la persona paga 1.950 € y la empresa 9.195 € más accidentes. Su puesto cuesta al menos 39.195 €.

La web dejará claro que la parte de la empresa **no sale del sueldo bruto**: se paga aparte.

### A dónde va cada euro

Un gráfico y una tabla con los mismos datos reparten el coste total entre cuatro destinos:

| Destino | Qué recibe |
|---|---|
| **La persona** | Su neto, después de la declaración |
| **La comunidad** | La cuota autonómica del IRPF, después de sus deducciones |
| **El Estado** | La cuota estatal del IRPF, después de sus deducciones |
| **La Seguridad Social y los organismos ligados a ella** | Las cuotas de la persona y de la empresa |

Puntos que hay que explicar bien:

- **La retención no va «al Estado» o «a la comunidad»:** es un anticipo único. El reparto sale de la declaración.
- **El reparto no siempre es mitad y mitad.** Cada comunidad aprueba su escala y sus mínimos. La web mostrará el porcentaje real de cada caso.
- **La deducción ligada al salario mínimo** se resta del total, después de separar las dos cuotas. Se mostrará aparte, sin inventar un reparto.
- **Es el reparto legal del impuesto de esa persona,** no en qué se gasta el dinero.

### Qué es exacto y qué es estimado

En la entrega 1 se parte de totales anuales, así que:

- El IRPF y su reparto entre Estado y comunidad son un **cálculo completo**, dentro de los casos admitidos.
- La parte de la empresa es una **estimación**: se deduce de lo que cotizó la persona. Pierde precisión en sueldos por encima del tope, si cambió el tipo de contrato o si hay bonificaciones. Los accidentes se muestran aparte.
- En la entrega 4, con la nómina mes a mes, la parte de la empresa se calcula con detalle.

## 4. Entregas

Cada entrega se puede publicar y usar por sí sola. Las explicaciones y los avisos están desde la primera.

| N.º | Entrega | A quién sirve |
|---|---|---|
| **1** | **Renta de 2026 explicada.** Declaración individual, 15 comunidades, uno o varios pagadores, con hijos y con el reparto entre Estado, comunidad y Seguridad Social | A quien quiere saber ya si en abril pagará o le devolverán |
| 2 | Familia completa: ascendientes, discapacidad y declaración conjunta. Los intereses y dividendos se adelantaron el 31-12-2026 | A familias que dudan entre individual y conjunta |
| 3 | «¿Qué pasa si…?»: dos situaciones lado a lado | A quien compara decisiones |
| 4 | Nómina explicada: un sueldo, una empresa, todo el año, con lo que paga la empresa mes a mes | A quien quiere entender su nómina o conocer su neto |
| 5 | Cambios durante el año: subidas, atrasos, bonus, alta a mitad de mes | A quien ve que un mes cobra distinto |
| 6 | Nómina con cambio de empresa o dos empresas a la vez | A quien quiere saber por qué le retuvieron de menos |
| 7 | Seguro médico y otras retribuciones en especie, en la nómina | A quien ve en su nómina importes que no cobra |
| 8 | Ceuta y Melilla | A sus residentes |

**Por qué empezar por la renta de 2026:**

- Es lo que la gente quiere saber ahora, antes de la campaña que se abre en primavera de 2027.
- El año ya está cerrado: se parte de lo cobrado y retenido de verdad, sin prever nada.
- No hace falta calcular antes la nómina. Los totales vienen en el certificado de retenciones de la empresa y, a menudo, en la nómina de diciembre.

**Objetivo de fechas:** la entrega 1, cuanto antes; la 2, antes de que se abra la campaña. La anterior empezó el 8 de abril; la fecha de la próxima no está confirmada.

**Lo que cuesta este orden:**

- Hay que cargar y comprobar desde el principio las escalas y los mínimos de las 15 comunidades. Se empieza por una para probar el motor, pero se publica con todas.
- El simulador oficial de la renta de 2026 aún no existe. Ver el apartado 9.

## 5. Primera entrega, en detalle

### Qué se pregunta

| Dato | Detalle |
|---|---|
| Comunidad de residencia en 2026 | Las 15 de régimen común |
| Año de nacimiento | Para el mínimo por edad |
| Por cada pagador: tipo | Empresa, o SEPE si se cobró el paro |
| Por cada pagador: importes | Retribución en dinero, retribución en especie con su ingreso a cuenta, Seguridad Social e IRPF retenido |
| Hijos | Año de nacimiento y si el mínimo se aplica entero o a medias |
| Ahorros | Intereses y dividendos en bruto, gastos de administración y depósito, y retención |
| Ventas | Total ganado con fondos y con acciones y criptomonedas, total perdido, pérdidas de los cuatro años anteriores y retención |
| Alquiler | Lo pagado en 2026 por la vivienda habitual y si se cumplen los requisitos |
| Otras situaciones | Lista para marcar, solo para avisar de lo que no se calcula |

Junto a cada importe, una ayuda dice dónde encontrarlo en el certificado de retenciones.

**Otras situaciones que se preguntan:** venta de una casa; dividendos de empresas extranjeras; ingresos por alquilar; segunda vivienda; plan de pensiones; hipoteca con derecho a la antigua deducción por vivienda; donativos; indemnizaciones; discapacidad o ascendientes a cargo. Si se marca alguna, el resultado lleva un aviso que dice si probablemente mejora, empeora o puede cambiar en los dos sentidos.

### Qué se muestra

1. **El resultado:** a pagar o a devolver, y cuánto.
2. **Por qué:** «Te retuvieron X y te correspondía Y», con los motivos ordenados por importe.
3. **El recorrido completo,** de lo cobrado al resultado, con cada paso y su norma.
4. **A dónde va cada euro:** persona, comunidad, Estado y Seguridad Social, con la parte de la empresa.
5. **Si la persona parece obligada a declarar,** solo con los datos que ha dado.

### Historias de usuario

**H1. Saber si pagaré o me devolverán.** Como persona asalariada, escribo los datos de mi certificado y veo el resultado de mi declaración.
- Con un solo pagador y sin hijos, se llega al resultado en una pantalla.
- Si falta un dato o no es válido, un mensaje dice cuál y cómo corregirlo.

**H2. Entender el cálculo.** Veo paso a paso las reducciones, las cuotas estatal y autonómica, y cómo actúa el mínimo personal y familiar.
- Se explica que el mínimo no se resta de los ingresos: se le aplica la escala y se resta de la cuota.
- Se aplican la reducción por rendimientos del trabajo y la deducción ligada al salario mínimo. El paro no cuenta como trabajo efectivo para esta última.

**H3. Entender por qué me sale a pagar.** Con varios pagadores, veo que cada uno retuvo como si fuera el único.
- Se muestra cuánto le retuvo cada pagador y qué porcentaje supone.

**H4. Contar con mis hijos.** Añado a mis hijos y veo cuánto baja mi declaración.
- Se tiene en cuenta el orden de nacimiento, el extra por menores de 3 años y el reparto entre los padres.

**H5. Saber a dónde va mi dinero.** Veo qué parte de mi IRPF es del Estado y cuál de mi comunidad, y qué cotizamos la empresa y yo.
- Las partes suman el total al céntimo.
- Lo estimado se distingue de lo calculado, también sin ver los colores.

**H6. Entender mis deducciones.** De cada reducción, mínimo o deducción veo de dónde sale, cuánto me ahorra y a quién le baja los ingresos.
- También veo las que no se me aplican y por qué.

**H7. Contar con mi alquiler.** Indico lo que pagué por mi vivienda habitual y veo si me corresponde la deducción estatal.

**H8. Fiarme del resultado.** Veo qué año y comunidad se calculan, cuándo se revisaron los valores y si está contrastado con el simulador oficial.

**H9. Mantener mi privacidad.** Uso la web sin registrarme y sin que mis datos salgan del navegador.

## 6. Las otras entregas

**Entrega 2, familia.** Compara la declaración individual y la conjunta, y dice cuál sale mejor y por cuánto. Para una pareja se piden los datos de las dos personas.

**Entrega 3, comparar.** Dos columnas con los mismos datos y una lista de lo que cambia. No recomienda qué hacer: muestra la diferencia.

**Entrega 4, nómina.** A partir del sueldo bruto, calcula el neto de cada mes.
- Separa cada cuota: contingencias comunes, desempleo, formación, MEI y solidaridad.
- Explica por qué se cotiza por las pagas extra todos los meses.
- El tipo de retención coincide con el simulador oficial en todos los casos de prueba.
- Al hacerla se decidirá si cubre 2027 o también 2026.

**Entrega 5, cambios.** Cada cambio es una línea con fecha: desde cuándo, qué y cuánto.
- El tipo de retención se recalcula cuando cambia el sueldo y se explica el salto.
- Un bonus se reparte entre los meses del año para cotizar, con el tope de cada mes.
- Los atrasos de años anteriores se tratan aparte: tienen un tipo fijo de retención.

**Entrega 6, varias empresas en la nómina.** Con dos empresas a la vez, el tope de cotización se reparte entre ellas.

**Entrega 7, especie.** Cada concepto indica si se cobra en dinero, si paga IRPF y si cotiza.

**Entrega 8, Ceuta y Melilla.** Se aplica la deducción del 60 % en la declaración y la reducción equivalente en la retención.

**Guardar los datos.** Desde la entrega 3 se podrán guardar en el navegador, si la persona lo pide, y descargar, cargar y borrar en un fichero.

### Fase 2: préstamo, hipoteca o anticipo de la empresa

Hasta entonces, la web pide el importe que figura en el certificado de retenciones. En la fase 2 lo calculará.

- **Cuenta, mes a mes:** capital pendiente × (tipo de referencia − tipo pagado) / 12. Si el tipo pagado no es inferior al de referencia, la especie es cero.
- **Tipo de referencia por defecto:** el interés legal del dinero (LIRPF, art. 43.1.1.º c).
- **Si la empresa se dedica a prestar dinero:** el valor no puede ser inferior al precio ofertado al público (letra f). Se podrá escribir otro tipo.
- **Admite** cambios de tipo durante el año y anticipos sin intereses.
- **Ejemplo:** 100.000 € pendientes al 1 %. Con una referencia del 2,5 % son 125 € al mes; con el 3,25 %, 187,50 €.

Por comprobar antes de programarlo:

- El interés legal de cada año, en su norma. Para 2026, el manual de la AEAT de la renta de 2025 da el 3,25 %, prorrogado mientras no haya presupuestos nuevos.
- Cómo se aplican al préstamo los descuentos «ordinarios o comunes» que la letra f) permite restar del precio ofertado, con su límite del 15 % y 1.000 € al año. Leer completa la consulta vinculante V1041-25.
- Los préstamos anteriores a 1992, que el mismo manual excluye.
- El ingreso a cuenta, que se suma al valor si la empresa no lo descuenta (art. 43.2).

## 7. Reglas del cálculo

1. **Mismos datos, mismo resultado.** El motor no usa la fecha del equipo ni depende de las pantallas.
2. **Mes a mes.** El año es la suma de los meses.
3. **Cada resultado trae su explicación:** pasos, importes intermedios y norma.
4. **La retención sigue el algoritmo oficial.** Las costumbres de cada empresa serán variantes con nombre.
5. **Los valores legales van aparte del código.** Cada uno lleva enlace a la norma, fecha de comprobación y estado: definitivo o provisional.
6. **Cada valor tiene fecha de inicio y de fin, no solo año.** Las normas cambian a mitad de año: en 2026 hubo dos versiones del algoritmo de retenciones.
7. **Sin valores heredados en silencio.** Si falta el valor de un año, la web no calcula ese año o avisa de que usa uno provisional.
8. **Tres etiquetas distintas:** real, previsto y supuesto.

### Redondeos (propuesta)

- Los cálculos se hacen con decimales exactos, no con los decimales binarios habituales de los ordenadores.
- La escala parte de la cuota acumulada que publica la norma en cada tramo y se redondea al céntimo una vez, al final. Comprobado con Renta WEB Open.
- El tipo de retención se **trunca** a dos decimales y los importes se redondean al céntimo, como manda el algoritmo oficial.
- Cada cuota de la Seguridad Social se redondea al céntimo por separado. Falta confirmar este punto con una fuente oficial.
- Los totales suman los importes ya redondeados, para que lo que se ve siempre cuadre.

## 8. Normas ya comprobadas

Resumen de lo que condiciona el alcance. Los importes de los ficheros de valores se volverán a comprobar al cargarlos.

| Regla | Qué se ha comprobado | Fuente |
|---|---|---|
| Retención | Hay algoritmo oficial de 2027, con una minoración nueva para sueldos de menos de 23.171,89 € | [AEAT, retenciones](https://sede.agenciatributaria.gob.es/Sede/Retenciones.shtml), [RIRPF, art. 85.3](https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820) |
| Deducción ligada al salario mínimo | 2026: hasta 590,89 €, con sueldos de menos de 20.048,45 €. 2027: hasta 1.033,58 €, con menos de 23.171,89 € | [RDL 5/2026, art. 28](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-3810), [RDL 38/2026, art. 5](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24120) |
| La misma deducción, en la nómina | El algoritmo de 2026 no la incluye y el de 2027 sí: en 2026 se recupera en la declaración | Algoritmos de 2026 y 2027 |
| Reducción por rendimientos del trabajo | Hasta 7.302 €, para rendimientos netos de menos de 19.747,50 € | [LIRPF, art. 20](https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764) |
| Declaración conjunta | Reducción de 3.400 € para matrimonios y de 2.150 € para familias monoparentales, con condiciones | LIRPF, art. 84 |
| Obligación de declarar | Límite general de 22.000 €. Con más de un pagador, 15.876 € si del segundo y siguientes se cobran más de 1.500 € | LIRPF, art. 96 |
| Deducción estatal por alquiler (nueva) | 10 % de lo pagado por la vivienda habitual, con base imponible de menos de 33.007,20 € y requisitos. Hasta 1.163 €. Baja solo la cuota estatal | LIRPF, arts. 67 y 68.6; [RDL 29/2026, art. 6](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20823) |
| Reparto del IRPF | A la comunidad le corresponde la cuota líquida autonómica de sus residentes que declaran; de quienes no declaran, el 50 % de lo retenido | [Ley 22/2009](https://www.boe.es/buscar/act.php?id=BOE-A-2009-20375) |
| Cuotas de empresa y trabajador en 2026 | Tipos de la tabla del apartado 3 | Orden de cotización de 2026 |
| Tope de cotización de 2026 | 5.101,20 € al mes | [Orden de cotización de 2026](https://www.boe.es/buscar/act.php?id=BOE-A-2026-7296) |
| MEI y solidaridad de 2027 | MEI del trabajador: 0,17 %. Solidaridad total: 1,38 %, 1,50 % y 1,75 % | [LGSS, disp. trans. 42.ª y 43.ª](https://www.boe.es/buscar/act.php?id=BOE-A-2015-11724) |
| Mínimos autonómicos | En 2025, varias comunidades tienen importes propios, no solo Madrid | [AEAT, Manual de Renta 2025](https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c14-adecuacion-impuesto-circunstancias-personales/minimo-autonomico-personal-familiar/cuadro-minimos-personales-familiares-estatal-autonomicos.html) |

### Pendiente de comprobar

- **Deducción por alquiler en 2026** (entrega 1). La norma entró en vigor en octubre de 2026 y habla de lo pagado «en el período impositivo». Parece incluir todo 2026, pero falta confirmarlo con el criterio de la Agencia Tributaria.
- **Escalas y mínimos autonómicos de 2026** (entrega 1), uno a uno, en su norma. Los del manual de la AEAT consultado son de 2025 y pueden haber cambiado, incluso a final de año. **Madrid, comprobada el 30-12-2026:** sin cambios. La [Ley 12/2026](https://www.boe.es/buscar/doc.php?id=BOCM-m-2026-90331), aún no recogida en el texto consolidado, no toca la escala ni los mínimos y rige desde 2027.
- **Tope de cotización de 2027 en euros** (entrega 4). El [RDL 46/2026, art. 3](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-26373) fija cómo se actualiza. No he encontrado publicada la orden con el importe; fuentes no oficiales dan cifras que difieren en céntimos. Se marcará como provisional.
- **Qué parte de la solidaridad de 2027 paga el trabajador** (entrega 4). Mismo motivo.

## 9. Cómo se comprueba

1. **Contra los simuladores oficiales.** Casos inventados, guardados como pruebas con la fecha de comparación.
   - Renta, ahora: el mismo motor se prueba con los valores de 2025 contra Renta WEB Open. Así se comprueba el método. Los valores de 2026 se revisan dos veces contra su norma.
   - Renta, en cuanto salga el simulador de 2026: se repiten los casos. Hasta entonces, el resultado lleva el aviso «sin contrastar con el simulador oficial».
   - Retenciones (entrega 4): simulador oficial del año que se calcule.
2. **Casos límite:** a un céntimo por debajo y por encima de cada tramo, tope de cotización, sueldos cercanos al mínimo, alta a mitad de mes, y nacimientos en enero y diciembre.
3. **Propiedad general:** ganar más bruto no debe dejar menos neto al año, salvo en saltos legales documentados.
4. **Contra la plantilla de Excel**, solo para detectar diferencias. Cada una se explica; no se copia el resultado.

**Una entrega está terminada cuando** pasan todas las pruebas, coincide al céntimo con el simulador en los casos guardados o la diferencia está explicada, y sus textos y avisos están revisados.

### Diferencias esperadas con la plantilla

- **Ahorro de 2026.** La plantilla resta entera una pérdida de 100 € de unos intereses de 150 €. La ley solo permite compensar el 25 % de esos intereses (LIRPF, art. 49). La declaración sería de unos +567,45 €, no +579,33 €.
- **Retención.** La plantilla no aplica los sueldos mínimos exentos de retención, el límite del 43 % ni el mínimo del 2 % de los contratos temporales.
- **Céntimos.** La plantilla no redondea las cuotas de la Seguridad Social.
- **Reducciones.** Resta las aportaciones a planes de pensiones sin comprobar su límite.
- **Sueldos bajos, cuarto hijo, ascendientes, discapacidad y declaración conjunta:** no los contempla o los simplifica.

## 10. Requisitos de la web

- **Privacidad.** Sin cuentas, analítica, cookies de seguimiento ni recursos de terceros. Los datos del usuario no van nunca en la dirección de la página. Se comprobará que calcular no provoca ninguna petición de red.
- **Lo que sí ve el alojamiento.** Como en cualquier web, el proveedor recibe la dirección IP de quien la visita. La página de privacidad lo dirá.
- **Accesibilidad.** Objetivo WCAG 2.2, nivel AA: teclado, lector de pantalla, contraste suficiente y nada indicado solo con color.
- **Móvil.** Se usa sin desplazamiento horizontal en 360 píxeles de ancho.
- **Lenguaje.** Frases cortas. Cada término legal se explica la primera vez.
- **Avisos visibles junto al resultado:** es orientativo, no es una web oficial, qué año calcula y cuándo se revisaron los valores.
- **Imagen propia.** No imita colores ni logotipos de la Administración.

## 11. Decisiones abiertas

| Tema | Propuesta | Cuándo hace falta |
|---|---|---|
| Primera entrega | **Decidido:** renta de 2026 | Hecho |
| Año 2025 | **Decidido:** solo para probar el motor; no se ofrece al público | Hecho |
| Intereses y dividendos | **Decidido el 31-12-2026:** se adelantan, antes que la declaración conjunta | Hecho |
| Ventas de acciones, fondos y criptomonedas | **Decidido el 31-12-2026:** se adelantan de la fase 3, pidiendo solo la ganancia o pérdida total | Hecho |
| Deducción estatal por alquiler | **Decidido:** en la entrega 1 | Hecho |
| Comparar con una nómina real | Decidirlo al preparar la entrega 5 | Más adelante |
| Tecnología | **Decidido:** Next.js con exportación estática, TypeScript, Tailwind y Vitest | Hecho |
| Alojamiento | GitHub Pages | Antes de publicar |
| Licencia del código | **Decidido:** MIT | Hecho |
