# Plan de la entrega 1: renta de 2026 explicada

**Estado:** aprobado el 30-12-2026. Pasos 1 a 10 terminados. El 11 está preparado, sin activar: ver [publicar.md](publicar.md). Desarrolla el apartado 5 de [requisitos.md](requisitos.md).

## Resultado

Una web pública donde una persona asalariada escribe los datos de su certificado de retenciones y ve si su renta de 2026 saldrá a pagar o a devolver, por qué, y a dónde va cada euro.

## Decisiones técnicas

| Decisión | Por qué |
|---|---|
| **Next.js con exportación estática, TypeScript, Tailwind y Vitest** | Ya lo conoces de otra web. Astro sería algo más ligero, pero no compensa aprenderlo |
| **Motor sin dependencias de la web** | Se prueba solo y se puede reutilizar |
| **decimal.js para los importes** | Los decimales normales de JavaScript fallan en los céntimos: 0,1 + 0,2 no da 0,3 exacto |
| **Valores legales en ficheros por año y comunidad** | Cambiar un tipo no obliga a tocar el código, y se ve qué cambió y cuándo |
| **Una prueba que rechaza valores sin norma, fecha o estado** | Evita publicar un importe sin fuente |

### Cómo se organiza

| Carpeta | Contenido |
|---|---|
| `src/motor/` | Las cuentas. Recibe datos y devuelve resultado y explicación |
| `src/valores/` | Escalas, mínimos y límites, con su fuente |
| `src/entrada/` | Lee y comprueba lo que se escribe en el formulario |
| `src/app/` | Las pantallas |
| `pruebas/casos/` | Casos inventados, con lo que dio el simulador oficial y la fecha |

Cada paso del motor devuelve: nombre, importe, operación, motivo, quién lo paga, quién lo recibe, norma y si es exacto o estimado. **Las pantallas solo muestran esos pasos; no calculan nada.** Así la explicación nunca contradice al resultado.

## Pasos

Cada paso es pequeño, lleva sus pruebas y se te enseña antes de seguir.

| N.º | Paso | Qué podrás ver |
|---|---|---|
| 1 | Preparar el proyecto en tu equipo, con `contexto/` en `.gitignore` | Una página vacía que funciona |
| 2 | Motor con Madrid y 2025, un pagador y sin hijos | Casos que coinciden con Renta WEB Open |
| 3 | Pantalla de datos y resultado, con cada número desplegable | La primera versión usable, en tu equipo |
| 4 | Valores de 2026 de Madrid y deducción ligada al salario mínimo | La renta de 2026 |
| 5 | Varios pagadores, paro cobrado y obligación de declarar | Por qué sale a pagar con dos pagadores |
| 6 | Hijos | Cuánto baja la declaración |
| 7 | A dónde va cada euro: Estado, comunidad, Seguridad Social y empresa | El gráfico y la tabla del reparto |
| 8 | Deducción estatal por alquiler | Si corresponde y cuánto |
| 9 | Las otras 14 comunidades, en grupos de 3 o 4 | Cada grupo, con sus fuentes y casos |
| 10 | Avisos, privacidad, accesibilidad y móvil | La web completa |
| 11 | Repaso final y publicación en `taxcheck.es` | La web pública |

Los pasos 1 a 10 no publican nada.

## Pruebas

- **Por comunidad:** al menos cinco casos de 2025 contrastados con Renta WEB Open: sueldo bajo, medio y alto, con hijos y con dos pagadores.
- **Límites:** un céntimo antes y después de cada tramo y de cada límite.
- **Reparto:** las partes suman siempre el total.
- **Privacidad:** una prueba comprueba que calcular no envía nada por la red.
- **Lo nuevo de 2026** no existe en el simulador de 2025. La deducción por alquiler y los importes de 2026 se comprueban a mano contra la norma y se repiten cuando salga el simulador.

### Lo aprendido al comparar con el simulador

- **Paro y deducción por salario mínimo.** El paro cuenta como «otras rentas», con un máximo de 6.500 €. Ni la ley ni el manual dicen si es bruto o neto. El simulador de 2025 compara el neto: le resta sus cotizaciones y su parte de los 2.000 € de gastos. El corte medido está entre 7.428,57 € y 7.429,72 €, y la fórmula da 7.428,57 €.
- **Límite de esa deducción.** No puede superar la cuota que corresponde al sueldo: la cuota total por el sueldo neto, calculado igual, y dividida entre la base liquidable.
- **Redondeo de la escala.** El cálculo oficial parte de la cuota acumulada que publica la norma en cada tramo, ya redondeada. Sumar los tramos sin redondear puede fallar por un céntimo.
- **Edad.** El aumento del mínimo se aplica a quien cumple 65 o 75 años en el ejercicio, aunque la ley diga «superior a».
- **Deducción ligada al salario mínimo.** Renta WEB Open no la aplica sola: hay que rellenar una ventana aparte. La web debe avisar de ello a quien le corresponda.

### Las otras 14 comunidades

- **Contraste.** Ocho casos de 2025 por comunidad: cuatro sueldos que recorren la escala, dos con cuatro hijos y 75 años, uno con sueldo bajo y uno con paro. En Baleares, además, uno con 67 años.
- **Canarias.** Su escala se publicó en diciembre de 2025 con efectos desde el 1 de enero de ese mismo año. El BOE la da como vigente desde 2026: para saber qué año cubre una norma hay que leer sus efectos, no solo esa fecha.
- **Baleares.** Desde los 65 años sube un 10 % todo el mínimo del contribuyente, también la parte general.
- **Escalas de 2026.** Solo cambian las de Extremadura y la Comunitat Valenciana. No hay simulador de 2026 para contrastarlas: se han comparado con el BOE.
- **Deducciones de cada comunidad.** Se avisa de las más comunes, con su norma, y no se suman. El simulador sí resta solo dos por edad: la de Canarias (65 años) y la de Castilla-La Mancha (75).
- **Cataluña.** Sí se calcula su deducción para quien solo declara por tener varios pagadores (art. 612-10). Seis casos coinciden con el simulador.

### Maternidad

- **Decidido el 30-12-2026:** se incluye en esta entrega, con la guardería y lo cobrado por adelantado.
- **Contraste.** Siete casos de 2025: año entero, nacimiento, tercer cumpleaños en enero, marzo y noviembre, alta posterior al parto e impuesto cero. No se ha podido ver en el simulador el resultado final cuando se cobró por adelantado: ahí se sigue la ley (art. 81.4).
- **Sin calcular.** Adopción y acogimiento, muerte de la madre o cambio de custodia a mitad de año, y los meses con el complemento de ayuda para la infancia. El formulario avisa de los dos últimos casos.

### Intereses y dividendos

- **Contraste.** 21 casos de 2025 en cinco comunidades coinciden con el simulador, con salario mínimo, paro, hijos y todos los tramos menos el cuarto (de 200.000 a 300.000 €).
- **El límite de 6.500 €.** Con más que eso en otras rentas se pierden la reducción por trabajo y la deducción ligada al salario mínimo. La ley no dice si es bruto o neto. El simulador usa el neto: con 6.700 € de dividendos y 300 € de gastos no se pierden. Para la reducción solo cuenta el ahorro; para la deducción se suma también el paro.
- **Límite de esa deducción.** Se calcula solo con la cuota del sueldo, sin la del ahorro.
- **El mínimo que sobra** del sueldo rebaja el impuesto del ahorro (art. 56.2).
- **Sin calcular.** Lo pagado a otro país por dividendos, y tener más gastos que ingresos. Las letras del Tesoro no llevan retención y tienen otro límite para declarar (1.000 €): la web lo avisa.

### Ventas de acciones, fondos y criptomonedas

- **Se piden totales,** no cada operación. El formulario explica cómo se calcula cada ganancia y cuándo se aplaza una pérdida por recompra.
- **Contraste.** 15 casos de 2025 coinciden con el simulador. Se han escrito todos como fondos; las acciones y criptomonedas usan la misma cuenta, pero no se han probado en sus propias ventanas.
- **Pérdidas.** Se restan sin límite de las ganancias y hasta el 25 % de los intereses y dividendos. Ese tope es común a las de este año y las anteriores (art. 49 y casilla 0439 y siguientes).
- **El límite de 6.500 €.** El simulador resta enteras las pérdidas del año, sin el tope del 25 %, y no resta las de años anteriores. La ley no lo aclara.
- **Obligación de declarar.** Vender con pérdidas, o con ganancias sin retención, obliga a declarar, salvo con menos de 1.000 € en total y pérdidas de menos de 500 €. Lo dice el manual de la renta de 2025 (capítulo 1).
- **Sin calcular.** Venta de una casa, compras anteriores a 1995 con reducción, y saldos negativos de intereses y dividendos de otros años.

### Privacidad

- **El navegador bloquea los envíos.** La web publicada lleva una política de seguridad (CSP) que impide enviar datos a otras webs o cargar algo de ellas. No se aplica con `npm run dev`.
- **Comprobado en Chrome,** en escritorio y móvil: después de cargar la página, calcular no hace ninguna petición ni guarda nada. Esa comprobación se hizo a mano; en `npm test` queda una que rechaza el código que envíe o guarde datos.

### Reparto del IRPF

- **Deducción ligada al salario mínimo.** Se enseña aparte. La Ley 22/2009, art. 26, da a la comunidad su cuota completa y no le descuenta esta deducción, así que parece que la asume el Estado. Es una lectura del texto, sin confirmar: la web no lo afirma.
- **Parte de la empresa.** Se deduce de lo que cotizó la persona, con contrato indefinido. Por encima del tope se supone el mismo sueldo todos los meses.

### Deducción estatal por alquiler

- **Qué pagos cuentan.** El 30-12-2026 seguía sin aclararse si valen los anteriores al 8 de octubre. La web enseña los dos casos y no suma ninguno al resultado.
- **Con la deducción por salario mínimo.** La ley no dice cómo se combinan si el impuesto se agota. La web no deja que el alquiler baje el impuesto de cero.
- **Ayudas al alquiler.** La ley no dice si hay que restarlas de lo pagado. Hay que revisarlo cuando salga el manual de 2026.

## Riesgos

| Riesgo | Qué haremos |
|---|---|
| Una comunidad cambia su escala de 2026 a última hora | Revisar los boletines antes de publicar y de nuevo antes de la campaña |
| Duda sobre si la deducción por alquiler cubre todo 2026 | Buscar el criterio de la Agencia Tributaria. Si no está claro, mostrarla aparte, sin sumarla al resultado |
| La gente toma el resultado como definitivo | Aviso junto al resultado, no solo al pie |
| La estimación de la parte de la empresa se lee como exacta | Etiqueta «estimado» y explicación |

## Lo que hará falta de ti

| Cuándo | Qué |
|---|---|
| Antes del primer commit | Nada: Git ya usa una dirección `noreply` de GitHub |
| Paso 9 | Nada: los casos se pasan por Renta WEB Open con un navegador automático, siempre con datos inventados |
| Antes de crear el repositorio | Dar el visto bueno |
| Paso 11 | Aprobar la publicación y cambiar el DNS en Hostinger |

**Licencia: MIT**, decidida el 30-12-2026.
