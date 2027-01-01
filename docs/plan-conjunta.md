# Plan de la declaración conjunta

**Estado:** propuesto el 31-12-2026, pendiente de aprobar. Desarrolla la entrega 2 de [requisitos.md](requisitos.md).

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
- **El mínimo por hijos** va entero, en vez de a medias.
- **Los límites no se duplican:** la reducción por trabajo, los 6.500 € de otras rentas, la obligación de declarar y el alquiler usan las mismas cifras que para una persona.

### Lo que hay que comprobar con el simulador

La ley no lo deja del todo claro. Se resolverá con casos inventados de 2025, antes de programar cada regla:

1. Si los 2.000 € de otros gastos se restan una vez o una por persona.
2. Cómo se calcula la deducción ligada al salario mínimo cuando trabajan los dos.
3. Cómo se combinan las pérdidas de uno con las ganancias del otro.
4. Cómo queda la deducción catalana por varios pagadores. Para contar pagadores se mira a cada cónyuge por separado, según el manual de la renta de 2025.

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

## Lo que necesito que decidas

| Pregunta | Propuesta |
|---|---|
| ¿Entra también la persona sola con hijos? | Sí, y primero: no hace falta pedir datos de nadie más |
| ¿La comparación aparece siempre o solo si se pide? | Solo si se pide, para no alargar el formulario a quien no la necesita |
