# 13 — Reglamento funcional: Truco uruguayo

**Versión del reglamento:** 1.0  
**Estado:** base documental para MVP; requiere validación de jugadores antes de considerarse definitiva.  
**Ámbito:** ENBARAJADOS, mercado uruguayo.  
**Fuentes principales:** QuienAnota, DesignTech, ConectaGames y Truco Uruguayo.

---

## 1. Identificación y objetivo

El Truco uruguayo es una variante del truco que se distingue por la **muestra**, que determina las **piezas**. Las piezas tienen jerarquía superior a las demás cartas y valores especiales para el envido y la flor.

El objetivo de la partida es alcanzar primero el puntaje acordado. La configuración predeterminada propuesta para ENBARAJADOS es **30 puntos**, divididos en 15 malas y 15 buenas.

La mano o ronda individual se disputa en hasta tres bazas. Gana la mano el jugador o equipo que gana dos bazas, aplicando las reglas de empate.

## 2. Jugadores y equipos

### Alcance MVP propuesto

- **1 contra 1:** dos jugadores, cada uno por su cuenta.
- **2 contra 2:** cuatro jugadores, en dos parejas.
- En 2 contra 2, los compañeros se sientan enfrentados.
- Los puntos de envido y flor se adjudican al equipo, pero se compara el mejor tanto individual, no se suman los tantos de los compañeros.

Las partidas de seis jugadores existen en algunas variantes, pero quedan fuera del MVP: incluyen modalidades adicionales como pico a pico que requieren reglas específicas.

## 3. Baraja

Se utiliza una baraja española de **40 cartas**:

- Palos: espadas, bastos, oros y copas.
- Por cada palo: 1, 2, 3, 4, 5, 6, 7, sota (10), caballo (11) y rey (12).
- Se excluyen 8, 9 y comodines.

Cada jugador recibe tres cartas. Después del reparto se descubre una carta adicional: la **muestra**. La muestra no se juega; determina qué cartas de su palo son piezas.

## 4. Muestra, piezas y regla del 12

Las piezas, de mayor a menor, son las siguientes cartas del palo de la muestra:

| Orden | Carta | Valor para envido/flor |
|---:|---|---:|
| 1 | 2 de la muestra | 30 |
| 2 | 4 de la muestra | 29 |
| 3 | 5 de la muestra | 28 |
| 4 | 11 (caballo) de la muestra — perico | 27 |
| 5 | 10 (sota) de la muestra — perica | 27 |

Las piezas superan incluso a las matas.

### Regla del 12 o alcahuete

Si la muestra es una de las cinco piezas, el rey (12) del mismo palo ocupa el lugar de esa pieza y hereda su fuerza y valor. La carta física de la muestra sigue fuera del juego.

Ejemplo: si la muestra es el 4 de oros, el 12 de oros pasa a funcionar como la pieza 4 de oros.

## 5. Jerarquía completa de cartas

De mayor a menor:

1. 2 del palo de la muestra.
2. 4 del palo de la muestra.
3. 5 del palo de la muestra.
4. 11 del palo de la muestra (perico).
5. 10 del palo de la muestra (perica).
6. As de espadas.
7. As de bastos.
8. 7 de espadas.
9. 7 de oros.
10. Todos los 3.
11. Los 2 que no sean pieza.
12. As de copas y as de oros.
13. Los 12 que no sean pieza.
14. Los 11 y 10 que no sean piezas.
15. 7 de copas y 7 de bastos.
16. Todos los 6.
17. Todos los 5 y 4 que no sean piezas.

Las cuatro cartas especiales posteriores a las piezas son las **matas**: as de espadas, as de bastos, 7 de espadas y 7 de oros.

Cartas de igual fuerza empatan: se produce una **parda**.

## 6. Reparto, mano y orden de juego

1. Se determina quién reparte.
2. Se reparten tres cartas a cada jugador.
3. Se descubre la muestra.
4. La persona situada a la derecha del repartidor es la **mano** y juega primero.
5. El turno avanza en sentido antihorario según la variante descrita por las fuentes consultadas.
6. El reparto rota en cada nueva mano.

La mano tiene prioridad en los empates de envido y en el resultado de tres bazas pardas.

En 2 contra 2, los compañeros se sientan enfrentados. La lógica de turnos y la identidad del pie deben mantenerse estables durante la mano.

## 7. Desarrollo de una mano: las tres bazas

Cada jugador juega una carta por baza. La carta de mayor jerarquía gana esa baza.

- La mano se compone de un máximo de tres bazas.
- Gana la mano quien obtiene dos bazas.
- Si una baza empata, se considera parda.

### Resolución de pardas

| Resultado | Ganador |
|---|---|
| Primera baza parda | La segunda baza decide; si también empata, decide la tercera |
| Primera baza ganada por un equipo y segunda parda | Gana el equipo que ganó la primera |
| Primera baza ganada por un equipo y tercera parda, habiendo perdido la segunda | Gana el equipo que ganó la primera |
| Tres bazas pardas | Gana la mano |

El motor debe calcular el resultado sin depender del orden en que los clientes envíen animaciones o confirmaciones.

## 8. Truco, retruco y vale cuatro

Los gritos aumentan los puntos en juego por la mano.

| Estado aceptado | Si se quiere | Si no se quiere |
|---|---:|---:|
| Sin truco cantado | 1 | — |
| Truco | 2 | 1 |
| Retruco | 3 | 2 |
| Vale cuatro | 4 | 3 |

Secuencia de subidas:

1. Un equipo canta **Truco**.
2. El equipo contrario puede querer, no querer o responder **Retruco**.
3. El equipo que cantó Truco puede responder **Vale cuatro**.
4. No se puede superar Vale cuatro.

La subida debe respetar la alternancia entre equipos. No se permite que un equipo se responda a sí mismo.

Si una propuesta no es querida, quien la cantó cobra el valor previamente aceptado indicado en la tabla. Si nadie canta, la mano vale un punto.

### Irse al mazo

Un jugador puede abandonar la mano diciendo o seleccionando «Me voy al mazo».

- En 1 contra 1, el rival gana la mano por el valor que corresponda.
- En 2 contra 2, el compañero del jugador que se fue puede continuar.
- Si ambos integrantes de un equipo abandonan, el equipo rival gana la mano.
- El sistema debe conservar los cantos ya realizados y resolver el valor vigente.

## 9. Envido

El envido se disputa por los tantos de las cartas y debe cantarse antes de jugar la primera carta.

Si se canta Truco pero todavía existe la oportunidad reglamentaria de cantar envido, el envido tiene prioridad y se resuelve antes de continuar con el Truco.

Si algún jugador tiene flor, no se juega envido.

### 9.1 Cálculo del envido

Valores comunes:
- Cartas del 1 al 7: su valor numérico.
- Sota (10), caballo (11) y rey (12): 0.
- Las piezas tienen valores especiales según la tabla de la sección 4.

Reglas de cálculo:

1. **Con una pieza:** sumar el valor de la pieza y el valor más alto de las otras dos cartas.
2. **Con más de una pieza:** tomar el valor completo de la pieza más alta y sumar la unidad de las otras piezas; si queda una carta común, sumar su valor.
3. **Sin piezas y con dos cartas del mismo palo:** sumar 20 más los valores de esas dos cartas.
4. **Sin piezas y sin dos cartas del mismo palo:** cuenta la carta de mayor valor.
5. **Empate de tantos:** gana la mano.

El máximo envido documentado es 37: pieza 2 (30) más un 7 (7).

Ejemplos:
- Pieza 4 (29) + 6 = 35.
- Dos cartas del mismo palo, 7 y 6: 20 + 7 + 6 = 33.
- Dos piezas: pieza más alta completa y unidad de la segunda pieza.

### 9.2 Cantos y puntuación

| Secuencia | Querido | No querido |
|---|---:|---:|
| Envido | 2 | 1 |
| Real envido | 3 | 1 |
| Falta envido | La falta | 1 |
| Envido + envido | 4 | 2 |
| Envido + real envido | 5 | 2 |
| Envido + envido + real envido | 7 | 4 |

La falta envido es una de las reglas con mayor variación. Para la variante base de ENBARAJADOS se propone que valga los puntos que le faltan al equipo que va primero para alcanzar el objetivo de la partida. Ejemplo: en una partida a 30, si el líder tiene 22 puntos, la falta vale 8.

Otras mesas limitan la falta a llegar a buenas cuando el líder todavía está en malas. Esa opción queda documentada como variante futura.

Si un canto no es querido, el equipo que lo propuso recibe el valor no querido correspondiente. La secuencia de subidas y el acumulado deben calcularse en el servidor.

## 10. Flor

La flor se canta antes de jugar la primera carta y anula el envido de esa mano.

Se tiene flor cuando se cumple alguna de estas condiciones:

- Las tres cartas son del mismo palo.
- Se tiene una pieza y las otras dos cartas son del mismo palo.
- Se tienen dos o más piezas, independientemente del palo de la tercera carta.

### 10.1 Cálculo de flor

- Sin piezas: 20 más la suma de los valores de las tres cartas del mismo palo.
- Con una pieza: valor de la pieza más los valores de las otras dos cartas.
- Con dos o más piezas: valor completo de la pieza más alta, unidad de las otras piezas y valor de la carta común restante, si existe.
- Figuras comunes valen cero.

La flor máxima documentada es 47: piezas 2, 4 y 5 (30 + 9 + 8).

### 10.2 Resolución de flores enfrentadas

Las fuentes consultadas difieren en los nombres y valores de las respuestas a flor. Para disponer de una secuencia implementable, la variante de trabajo toma como referencia la tabla detallada de DesignTech:

| Respuesta | Valor propuesto |
|---|---:|
| Flor sin respuesta rival | 3 |
| Con flor me achico | 4 para la flor más alta |
| Con flor envido querido | 5 para la flor más alta |
| Con flor real envido querido | 6 para la flor más alta |
| Contra flor al resto querida | La flor ganadora define la partida |
| Contra flor no querida | 4 para quien la cantó |

La comparación se resuelve por el valor de flor; en empate, gana la mano. Las flores deben revelarse en el momento previsto por el reglamento, no antes si ello expone información estratégica.

**Validación obligatoria:** antes del lanzamiento, contrastar esta tabla con jugadores uruguayos. QuienAnota describe una resolución simplificada de flor contra flor por seis puntos; no debe mezclarse con la tabla anterior sin decidir qué variante será la oficial de la plataforma.

## 11. Orden de cobro

La lógica de tanteo debe seguir un orden único:

1. Resolver envido o flor, si corresponde.
2. Resolver la mano de Truco.
3. Aplicar los puntos al tanteador.
4. Comprobar si algún equipo alcanzó el objetivo.
5. Si nadie ganó, iniciar el siguiente reparto.

Si un canto termina la partida inmediatamente (por ejemplo, una falta envido o contra flor al resto querida), no se continúa jugando la mano salvo que la variante definida lo requiera.

## 12. Tanteador y final de partida

Configuración predeterminada propuesta:
- Objetivo: 30 puntos.
- Malas: 0–14.
- Buenas: 15–29.
- Gana el primer equipo que alcanza o supera 30 puntos.

Configuraciones privadas futuras:
- 30 puntos (15 malas / 15 buenas).
- 40 puntos (20 malas / 20 buenas).

La transición de malas a buenas es visual y de tanteador; no cambia por sí misma la jerarquía de cartas.

## 13. Reglas digitales y validaciones del servidor

El servidor debe validar:
- Que el jugador solo juegue una carta de su mano.
- Que la carta no haya sido jugada previamente.
- Que la muestra y las piezas se hayan determinado correctamente.
- Que los cantos sean legales según turno, estado y equipo.
- Que no se cante envido si existe flor en la mano.
- Que las respuestas a Truco/Retruco/Vale cuatro respeten alternancia.
- Que los empates se resuelvan según mano y bazas.
- Que el tanteador no se actualice dos veces por reintentos de red.
- Que un jugador desconectado no pueda realizar acciones duplicadas al reconectar.

Las cartas ocultas no deben enviarse a los clientes rivales.

## 14. Casos de prueba mínimos

1. Cada una de las cinco piezas supera a cualquier mata.
2. El 2 de muestra supera al 4, 5, perico y perica.
3. La regla del 12 se activa solo cuando la muestra es una pieza.
4. La muestra no puede jugarse.
5. Las cuatro matas respetan su orden.
6. Una carta de igual jerarquía produce parda.
7. Tres pardas adjudican la mano a quien es mano.
8. Primera baza parda y segunda ganada: gana quien ganó la segunda.
9. Envido con dos cartas del mismo palo suma 20 más ambas.
10. Envido con pieza utiliza el valor especial correspondiente.
11. La flor impide cantar envido.
12. La falta envido calcula el faltante según el líder.
13. Truco no querido entrega un punto; Retruco no querido, dos; Vale cuatro no querido, tres.
14. Un compañero puede continuar cuando su pareja se va al mazo.
15. La partida termina al alcanzar el objetivo.

## 15. Variantes y decisiones todavía abiertas

- Confirmar si el MVP habilita 1 vs. 1 y 2 vs. 2 desde el primer día.
- Confirmar el sentido exacto de reparto y turnos con jugadores de referencia.
- Validar la tabla de respuestas a flor.
- Validar el tratamiento de falta envido en malas.
- Definir si se implementarán señas; para el MVP se recomienda no incluir comunicación libre ni señales privadas no documentadas.
- Definir duración máxima de turno y efecto de timeout.
- Mantener seis jugadores y pico a pico fuera del MVP.

## 16. Fuentes consultadas

- QuienAnota — reglas, piezas, jerarquía, envido, flor y falta envido: https://quienanota.com/reglas-del-truco-uruguayo
- DesignTech — reglamento, puntuación, flor y 2 vs. 2: https://designtech.uy/juegos/truco/reglas.php
- ConectaGames — reglas de Truco Uruguayo: https://www.conectagames.com/rules/truco_uy?lang=ES
- Truco Uruguayo — guía de aprendizaje y reglas: https://trucouruguayo.uy/aprender-truco-uruguayo.html
- GitHub — Manual de Truco Uruguayo: https://github.com/eltopouy/truco-uruguayo/blob/main/reglas.md

Las fuentes se consultaron como referencias comparativas. Las discrepancias señaladas deben resolverse mediante validación comunitaria antes de congelar la versión de producción.
