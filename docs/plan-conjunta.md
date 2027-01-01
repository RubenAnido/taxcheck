# Plan de la declaración conjunta

**Estado:** aprobado el 1-1-2027. Pasos 1 y 2 hechos. Desarrolla la entrega 2 de [requisitos.md](requisitos.md).

## Resultado

La web dirá cuál sale mejor, declarar por separado o juntos, por cuánto dinero y por qué.

## Quién puede

| Caso | Quién declara junto | Rebaja de la base |
|---|---|---|
| **Matrimonio** | Los dos cónyuges y sus hijos menores | 3.400 € |
| **Una persona sola con hijos** | El padre o la madre y los hijos menores que conviven con él o ella | 2.150 €, salvo que conviva con el otro progenitor |

Una pareja de hecho no puede declarar junta. Uno de los dos sí puede hacerlo con los hijos, pero sin la rebaja si viven todos juntos.

Cuenta la situación del 31 de diciembre. Si uno declara por separado, todos tienen que hacerlo.

## Reglas que cambian la cuenta

Todas salen de la Ley 35/2006, arts. 82 a 84.

- **Todo se suma** en una sola declaración, con una sola escala. Por eso suele convenir cuando uno gana poco o nada, y no cuando los dos tienen sueldos parecidos.
- **La rebaja** se resta primero del sueldo y, si sobra, de los ahorros.
- **Un solo mínimo personal** de 5.550 €, no uno por cónyuge. Los aumentos por edad sí se miran en cada uno.
- **El mínimo por hijos** va entero en un matrimonio, en vez de a medias.
- **Los límites no se duplican:** la reducción por trabajo, los 6.500 € de otras rentas, la obligación de declarar y el alquiler usan las mismas cifras que para una persona.

### Lo que se comprobó con el simulador

La ley no lo deja del todo claro. Comprobado el 1-1-2027 con 39 casos inventados de 2025 en Renta WEB Open, guardados en [renta-2025-conjunta.json](../pruebas/casos/renta-2025-conjunta.json):

| Duda | Respuesta |
|---|---|
| Los 2.000 € de otros gastos | Se restan **una sola vez**, aunque trabajen los dos |
| La deducción ligada al salario mínimo | Se mira la **suma de los sueldos**. Con dos salarios mínimos se pierde entera. El paro y los ahorros del otro cuentan para el límite de 6.500 €. Su tope se reparte sobre la base de antes de la rebaja |
| Las pérdidas de uno y las ganancias del otro | **Se restan entre sí**, también las de otros años. El tope del 25 % es común y se calcula sobre los intereses de los dos |
| La deducción catalana | Es la misma resta, con las cuotas de la declaración conjunta. El simulador no comprueba si hay derecho: eso sigue el manual y mira los pagadores de cada cónyuge |

En resumen, la conjunta se calcula como si todo lo hubiera ganado una sola persona, con la rebaja, los hijos enteros y los aumentos por edad de cada cónyuge.

**Hijos a medias.** Si el otro progenitor también tiene derecho al mínimo, sigue contando la mitad. El simulador da la rebaja de 2.150 € sin preguntar si se vive con el otro progenitor. La ley la niega en ese caso (art. 84.2.4.º), así que la web lo preguntará.

## Qué se pregunta

Después de los datos de siempre aparece una pregunta: **«¿Quieres comparar con la declaración conjunta?»**

- **No.** La web sigue igual que ahora.
- **Con mi cónyuge.** Pide su año de nacimiento, sus pagadores, sus ahorros y sus ventas. Si no tuvo ingresos, basta con marcarlo.
- **Con mis hijos, sin cónyuge.** Pregunta cuáles son menores y conviven contigo, y si vives con su otro progenitor.

Se supone que los dos viven en la misma comunidad.

## Qué se muestra

1. **La respuesta:** «Os sale mejor juntos, por X €», o por separado, o que da igual.
2. **Una tabla:** el resultado de cada uno por separado, la suma, y el resultado conjunto.
3. **Por qué:** cuánto ahorra la rebaja y cuánto cuesta sumar los sueldos y perder un mínimo personal.
4. **El recorrido completo** de la opción que se elija, como ahora, con cada paso y su norma.

También avisará de que quien no está obligado a declarar y sale a pagar puede no presentarla. Eso puede cambiar qué opción conviene.

## Pasos

Cada paso lleva sus pruebas y se te enseña antes de seguir.

| N.º | Paso | Qué podrás ver |
|---|---|---|
| 1 | Resolver las dudas con el simulador y guardar los casos | Las reglas confirmadas |
| 2 | Motor: una persona sola con hijos | Casos que coinciden con el simulador |
| 3 | Motor: matrimonio, con uno o dos sueldos, ahorros y ventas | Lo mismo, con dos personas |
| 4 | Pantalla: la pregunta y los datos del cónyuge | El formulario, en escritorio y móvil |
| 5 | Pantalla: la comparación y el porqué | La respuesta completa |
| 6 | Alquiler, reparto y obligación de declarar en conjunta | Todo coherente con la opción elegida |

**Pruebas:** al menos 15 casos contrastados con el simulador en varias comunidades, los límites de cada regla, y que nunca se recomiende la opción más cara.

## Lo que queda fuera

- Padres o abuelos a cargo y discapacidad: son el resto de la entrega 2 y tendrán su propio plan.
- Ingresos de los hijos. En conjunta se suman; la web lo avisará.
- Cónyuges en comunidades distintas, o uno que viva en el extranjero.
- Bodas, separaciones y fallecimientos: solo se avisa de que cuenta el 31 de diciembre.

## Decidido el 1-1-2027

| Pregunta | Decisión |
|---|---|
| ¿Entra también la persona sola con hijos? | Sí, y primero: no hace falta pedir datos de nadie más |
| ¿La comparación aparece siempre o solo si se pide? | Solo si se pide, para no alargar el formulario a quien no la necesita |
