# 14 — Reglamento funcional: Conga

**Versión del reglamento:** 1.0  
**Estado:** base documental para MVP; requiere validar valores y detalles de algunas reglas con jugadores uruguayos.  
**Ámbito:** ENBARAJADOS, mercado uruguayo.  
**Fuentes principales:** El Abrojo / La Jarana y ConectaGames.

---

## 1. Identificación y objetivo

Conga es un juego de combinación de cartas de la familia del Rummy. Cada jugador intenta ligar sus cartas en grupos o escaleras y reducir al mínimo el valor de las cartas que quedan sueltas.

La variante documentada por El Abrojo contempla:
- Formar una conga: escalera de siete cartas consecutivas del mismo palo, que gana la partida.
- Cerrar una mano cuando las cartas ligadas y los puntos sueltos cumplen el límite.
- Eliminar rivales por acumulación de puntos, normalmente al superar 100.

Para el MVP se adopta como base la partida por puntos hasta 100, con victoria inmediata por conga natural de siete cartas.

## 2. Jugadores

- Base propuesta: de 2 a 4 jugadores.
- Modalidad individual, todos contra todos.
- Sin equipos.
- Cada jugador administra su propia mano y puntaje acumulado.

El Abrojo no precisa el máximo de participantes en el apartado de Conga; el rango de 2 a 4 se toma del reglamento de ConectaGames y debe confirmarse en las pruebas.

## 3. Baraja y comodín

### Variante base seleccionada

Se utiliza una baraja española de 40 cartas:
- Cuatro palos: espadas, bastos, oros y copas.
- Cartas 1 a 7 y figuras 10, 11 y 12.
- El **as de oros funciona como comodín** según el material uruguayo de El Abrojo.

Esto significa que el as de oros no se trata como un as ordinario durante esta variante: puede sustituir una carta para completar una combinación.

### Variantes documentadas, fuera del MVP inicial

- Baraja de 48 cartas: se agregan 8 y 9.
- Baraja de 50 cartas: 48 cartas más dos comodines.
- ConectaGames también describe una variante de 40 cartas sin comodines.

No mezclar estas configuraciones. Cada una debe tener un identificador de reglas distinto si se incorpora en el futuro.

## 4. Preparación y reparto

1. Barajar las 40 cartas.
2. Repartir siete cartas a cada jugador.
3. Colocar el resto boca abajo como mazo de robo.
4. Voltear la primera carta del mazo y colocarla boca arriba para iniciar el pozo de descarte.
5. Elegir quién comienza y continuar en el sentido acordado para la mesa.

Las fuentes no fijan un criterio universal para elegir al primer jugador ni el sentido de turno. Para el MVP se recomienda que el creador de la mesa sea mano en la primera ronda y que el primer turno rote en las rondas siguientes. Esta decisión operativa debe quedar visible en las reglas de sala.

## 5. Combinaciones válidas o ligues

Las combinaciones reducen el puntaje de las cartas que el jugador conserva sin ligar.

### 5.1 Escalera

Tres o más cartas consecutivas del mismo palo.

Ejemplo: 3, 4 y 5 de copas.

### 5.2 Pie, trío o cuarteto

Tres o cuatro cartas del mismo índice/valor, de palos diferentes.

Ejemplo: 7 de espadas, 7 de bastos y 7 de copas.

### 5.3 Conga

Siete cartas consecutivas del mismo palo. En la variante base, una conga natural, sin comodín, gana la partida automáticamente.

### 5.4 Comodín

El as de oros puede sustituir una carta necesaria para completar un ligue, de acuerdo con la variante de 40 cartas de El Abrojo.

Para que una combinación sea válida:
- El comodín debe representar una carta concreta.
- No puede representar dos cartas a la vez.
- El sistema debe impedir duplicar una misma carta física o una misma carta representada dentro de una combinación.
- La carta representada debe respetar palo, valor y continuidad de la combinación.

**Pendiente de validación:** las fuentes uruguayas consultadas no detallan completamente si se permite más de un comodín por combinación, ni el valor de penalización del as de oros cuando queda suelto. En el MVP no se deben inventar estas reglas: el comportamiento debe definirse con jugadores de referencia antes de cerrar el motor.

## 6. Desarrollo del turno

Cada jugador comienza y termina su turno con siete cartas, salvo durante la resolución de corte.

En su turno:

1. **Robar:** tomar una carta del mazo boca abajo o la última carta visible del pozo.
2. **Evaluar:** revisar posibles escaleras, tríos, cuartetos y opciones de corte.
3. **Descartar:** elegir una carta y colocarla boca arriba en el pozo.
4. **Finalizar turno:** queda con siete cartas y pasa el turno al siguiente jugador.

No se puede tomar una carta cualquiera del medio del pozo: solo la última carta visible.

### Mazo agotado

Las fuentes base no explican con precisión el reciclado del mazo. Para el MVP se propone:
- Si el mazo se agota, conservar la carta superior del pozo.
- Barajar el resto del pozo y formar un nuevo mazo boca abajo.
- Si no hay cartas suficientes para reciclar, aplicar una resolución de agotamiento de ronda previamente definida y probada.

Esta regla técnica queda pendiente de validación y debe mostrarse en la ayuda del juego si se adopta.

## 7. Cerrar o cortar

El corte finaliza la mano y activa el recuento de todos los jugadores.

Según la fuente uruguaya de El Abrojo:
- El jugador puede combinar 4, 5, 6 o 7 cartas.
- Las cartas restantes sin combinar no pueden sumar más de 5 puntos.
- El jugador que corta señala el cierre descartando una carta boca abajo, en vez de dejarla boca arriba.
- Debe mostrar sus combinaciones antes del recuento.

La descripción de ConectaGames indica que el corte solo se permite después de haber completado al menos una ronda. Para la variante base se adopta esta restricción: ningún jugador puede cortar en el primer turno global antes de que todos hayan tenido oportunidad de jugar una vez.

### Requisito de corte

Para poder cerrar:
- Debe existir al menos un ligue válido de cuatro o más cartas en total.
- El total de cartas sueltas debe ser como máximo 5 puntos.
- El jugador anuncia el corte mediante la acción de cierre.
- El servidor valida las combinaciones y el valor de las cartas sueltas.

La fuente de El Abrojo indica que el jugador puede conservar más de una carta suelta siempre que no sumen más de cinco puntos. Por tanto, no debe implementarse como una obligación de quedarse con una sola carta.

## 8. Resolución del cierre y acomodar cartas

Una vez que alguien corta:

1. Se detiene el ciclo de turnos.
2. El jugador que cortó muestra sus ligues.
3. Los demás jugadores muestran sus combinaciones.
4. En orden de turno, los demás pueden acomodar cartas sueltas en ligues expuestos por otros jugadores, siempre que la carta encaje legalmente.
5. Se calcula el valor de las cartas que continúan sueltas.
6. Se actualizan los puntajes acumulados.

El Abrojo señala que acomodar cartas no está permitido cuando quien cerró obtiene -10 por tener todas sus cartas combinadas. ConectaGames también excluye el acomodado cuando se cierra con -10 y cuando se produce conga sucia en la modalidad de 50 cartas.

En el MVP:
- El acomodado se habilita solo después de mostrar las combinaciones.
- No se permite alterar una combinación existente de forma que deje de ser válida.
- Cada carta solo puede acomodarse una vez.
- El servidor valida el resultado final de cada ligue.
- Si el jugador que cortó tiene todas sus cartas ligadas, recibe -10 y se omite la fase de acomodado.

## 9. Puntuación de cartas sueltas

ConectaGames documenta estos valores para la modalidad de 40 cartas:

| Carta | Puntos |
|---|---:|
| As (excepto as de oros comodín en la variante uruguaya seleccionada) | 1 |
| 2 a 7 | Valor numérico |
| Sota (10) | 8 |
| Caballo (11) | 9 |
| Rey (12) | 10 |

Solo se suman las cartas que quedan sin ligar después de la fase de acomodado.

### Comodín suelto

El Abrojo identifica el as de oros como comodín, pero no especifica claramente su penalización cuando queda sin ligar. ConectaGames asigna 50 puntos al comodín en su variante de 50 cartas. Ese valor no se debe trasladar automáticamente a la versión uruguaya de 40 cartas.

**Decisión pendiente bloqueante:** validar con jugadores de Conga uruguaya si el as de oros suelto vale 1, 20, 25, 50 u otro valor, o si no puede quedar suelto. No programar un valor supuesto como si fuera una regla confirmada.

## 10. Bonificación por cierre perfecto

Si el jugador corta con todas sus cartas ligadas:
- Se le descuentan 10 puntos.
- No se realiza la fase de acomodado.
- Se registra el cierre perfecto.

Si las siete cartas forman una única escalera de siete cartas consecutivas del mismo palo, se trata de una conga natural y el jugador gana la partida automáticamente.

La variante de ConectaGames de 50 cartas también describe una «conga sucia» con comodín, que no gana automáticamente y descuenta 50 puntos. No forma parte de la variante base de 40 cartas.

## 11. Final de partida

El límite predeterminado es **100 puntos**.

- Después de cada cierre, se suman los puntos sueltos de cada jugador.
- El jugador que llega o supera 100 queda eliminado.
- La partida continúa mientras haya más de un jugador no eliminado.
- Gana el último jugador que permanece por debajo del límite.
- Una conga natural de siete cartas gana inmediatamente.

Si el jugador que cortó alcanza el límite y todos los demás también lo superan, El Abrojo indica que gana quien no cortó. Esta situación debe implementarse como regla especial de desempate de eliminación y validarse con jugadores antes del lanzamiento.

## 12. Reglas digitales y validaciones del servidor

El servidor debe validar:
- Que el jugador roba solo del mazo o de la carta superior del pozo.
- Que el jugador descarte una carta que realmente tiene.
- Que la mano vuelva a siete cartas al finalizar el turno.
- Que las combinaciones tengan palo, secuencia y valores válidos.
- Que el comodín no represente dos cartas ni genere duplicados.
- Que el corte respete el umbral de cinco puntos.
- Que el jugador no pueda cortar antes de que se habilite esa acción.
- Que el acomodado no modifique combinaciones de forma ilegal.
- Que las cartas sueltas se puntúen una sola vez.
- Que el -10 y la victoria por conga se apliquen una sola vez.
- Que la eliminación por 100 puntos y la condición de último jugador se calculen en servidor.

## 13. Casos de prueba mínimos

1. Se reparten siete cartas a cada jugador.
2. El pozo comienza con una carta visible.
3. Robar del pozo toma únicamente la carta superior.
4. Robar del mazo no revela la carta a otros jugadores.
5. El turno termina con siete cartas.
6. Un trío de tres cartas del mismo valor es válido.
7. Un cuarteto de cuatro cartas del mismo valor es válido.
8. Una escalera de tres cartas consecutivas del mismo palo es válida.
9. Una combinación con cartas de palos diferentes no es escalera.
10. El as de oros funciona como comodín en la variante base.
11. El mismo comodín no puede representar dos cartas.
12. No se puede cortar con más de cinco puntos sueltos.
13. No se puede cortar antes de la primera vuelta completa.
14. El descarte boca abajo identifica el corte.
15. El cierre con todas las cartas ligadas aplica -10.
16. El cierre con siete cartas en una escalera natural declara conga.
17. El acomodado no se habilita después de un cierre perfecto.
18. Una carta acomodada deja de sumar puntos sueltos.
19. El jugador que alcanza 100 queda eliminado.
20. La partida termina cuando queda un único jugador no eliminado.

## 14. Decisiones y variantes pendientes

- Confirmar el número de jugadores admitido habitualmente en Uruguay.
- Confirmar el orden de secuencia, especialmente el paso de 7 a las figuras.
- Confirmar el valor del as de oros cuando queda suelto.
- Confirmar si se permite más de un comodín por ligue en otras modalidades.
- Confirmar si el corte exige 4 cartas ligadas como mínimo o si existen mesas que permiten cerrar con menos.
- Confirmar el momento exacto en que se permite cortar.
- Confirmar el orden y restricciones para acomodar cartas.
- Confirmar la regla especial cuando el que corta también supera 100.
- Definir el comportamiento cuando se agota el mazo.
- Mantener las variantes de 48 y 50 cartas fuera del MVP inicial.

## 15. Fuentes consultadas

- El Abrojo / La Jarana — Proyecto Espacio Lúdico, apartado «Conga»: https://www.elabrojo.org.uy/wp-content/uploads/2020/11/librillo-espacio-ludico-LaJarana.pdf
- ConectaGames — Reglas de Conga: https://www.conectagames.com/rules/conga?lang=ES
- ConectaGames — Reglas de Chinchón, como referencia comparativa de variantes: https://www.conectagames.com/rules/chinchon_es?lang=ES

El reglamento de El Abrojo se prioriza por ser una fuente uruguaya y describir expresamente la variante con as de oros como comodín. ConectaGames se utiliza para completar valores y aclarar mecánicas, pero las diferencias entre modalidades se mantienen señaladas.
