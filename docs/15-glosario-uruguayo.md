# 15 — Glosario uruguayo de Truco y Conga

**Versión:** 1.0  
**Estado:** referencia para implementación. Los términos marcados como ⚠️ dependen de decisiones pendientes del doc `12` y de la validación de los reglamentos `13` y `14`.

Propósito: un solo lugar donde cada término tenga definición, regla asociada y referencia al reglamento. Evita que frontend, backend e IA implementen el mismo concepto con nombres distintos.

---

## Truco uruguayo

| Término | Definición | Regla asociada | Ref. |
|---|---|---|---|
| **Muestra** | Carta extra que se destapa después del reparto. No se juega: define el palo de las piezas. | Determina piezas y regla del 12. | `13` §3–4 |
| **Pieza** | Cartas del palo de la muestra con jerarquía y valor de envido/flor superiores: 2 (30), 4 (29), 5 (28), perico (27), perica (27). | Supera incluso a las matas. | `13` §4 |
| **Perico** | El 11 (caballo) del palo de la muestra. Cuarta pieza. | Valor 27 en envido/flor. | `13` §4 |
| **Perica** | El 10 (sota) del palo de la muestra. Quinta pieza. | Valor 27 en envido/flor. | `13` §4 |
| **Regla del 12 / alcahuete** | Si la muestra es una pieza, el 12 (rey) del mismo palo ocupa su lugar y hereda fuerza y valor. La carta de muestra sigue fuera del juego. | Solo se activa si la muestra es pieza. | `13` §4 |
| **Mata** | Las cuatro cartas especiales tras las piezas: as de espadas, as de bastos, 7 de espadas, 7 de oros. | Jerarquía fija por debajo de las piezas. | `13` §5 |
| **Fuerza** | Jerarquía de una carta para ganar bazas (escala de 17 niveles del doc 13 §5). | Comparación de cartas en baza. | `13` §5 |
| **Parda** | Baza empatada: cartas de igual fuerza. | Rige la resolución de tres bazas y los empates de envido. | `13` §5, §7 |
| **Mano** | Jugador que inicia la mano (a la derecha del repartidor) y tiene prioridad en empates de envido y en tres bazas pardas. | Rota en cada reparto. | `13` §6 |
| **Pie** | En 2 vs. 2, el compañero de la mano. Identidad estable durante la mano. | Sentido de turnos. | `13` §6 |
| **Repartidor** | Quién reparte la mano actual. Rota en cada mano. | — | `13` §6 |
| **Mano / ronda** | Ciclo completo: reparto → envido/flor → tres bazas → tanteo. | Hasta tres bazas; gana quien gana dos. | `13` §7 |
| **Baza** | Cada jugada de una carta por jugador; gana la de mayor jerarquía. | Máximo tres por mano. | `13` §7 |
| **Truco / Retruco / Vale cuatro** | Gritos que suben el valor de la mano: 1 → 2 → 3 → 4. | Alternancia entre equipos; no se puede autoresponder. | `13` §8 |
| **Querer / no querer** | Aceptar o rechazar un canto. Si no se quiere, el proponente cobra el valor previo. | Tablas del doc 13 §8 y §9.2. | `13` §8–9 |
| **Irse al mazo** | Abandonar la mano. El rival cobra el valor vigente; en 2 vs. 2 el compañero puede continuar. | Conserva los cantos ya realizados. | `13` §8 |
| **Envido** | Canto por los tantos de las cartas, antes de jugar la primera carta. | Anulado si hay flor. Prioridad sobre Truco. | `13` §9 |
| **Tantos** | Valor de las cartas para envido/flor: 1–7 su valor; figuras 0; piezas su valor especial. | Máximo envido documentado: 37. | `13` §9.1 |
| **Real envido** | Subida del envido (3 puntos querido). | — | `13` §9.2 |
| **Falta envido** | Canto que vale lo que le falta al equipo líder para el objetivo (variante propuesta). ⚠️ *Validar en malas.* | Puede terminar la partida. | `13` §9.2, §11 |
| **Flor** | Tres cartas del mismo palo, o una pieza + dos del mismo palo, o dos piezas. Anula el envido. | Se canta antes de la primera carta. | `13` §10 |
| **Respuestas a flor** | Secuencia de respuesta a flor enfrentada (achico, envido querido, real, contra flor al resto). ⚠️ *Tabla pendiente de validación.* | DesignTech como referencia de trabajo. | `13` §10.2 |
| **Contra flor al resto** | Canto de flor que hace que la flor ganadora defina la partida. | Termina la mano. | `13` §10.2, §11 |
| **Orden de cobro** | Secuencia fija de resolución: envido/flor → mano → tanteador → comprobar objetivo → siguiente reparto. | Nunca saltarse pasos. | `13` §11 |
| **Tanteador** | Marcador de la partida. Objetivo 30 (15 malas / 15 buenas). | Malas/buenas es solo visual. | `13` §12 |
| **Malas / Buenas** | Fases del tanteador: 0–14 y 15–29. | No cambia jerarquía de cartas. | `13` §12 |
| **Señas** | Comunicación privada no documentada. Fuera del MVP. | — | `13` §15 |
| **Pico a pico** | Modalidad de 6 jugadores. Fuera del MVP. | — | `13` §2 |

## Conga

| Término | Definición | Regla asociada | Ref. |
|---|---|---|---|
| **Ligue** | Combinación válida: escalera, pie/trío o cuarteto. | Reduce el puntaje de las cartas sueltas. | `14` §5 |
| **Escalera** | Tres o más cartas consecutivas del mismo palo. | — | `14` §5.1 |
| **Pie / Trío / Cuarteto** | Tres o cuatro cartas del mismo valor de palos distintos. | — | `14` §5.2 |
| **Conga** | Escalera de siete cartas consecutivas del mismo palo. La **conga natural** (sin comodín) gana la partida. | Victoria inmediata. | `14` §5.3, §10 |
| **Comodín** | El as de oros sustituye una carta concreta en un ligue. | No puede representar dos cartas ni duplicar cartas. ⚠️ *Penalización si queda suelto: pendiente bloqueante.* | `14` §5.4, §9 |
| **Robo** | Tomar una carta del mazo o la carta superior del pozo. | Solo la última visible del pozo. | `14` §6 |
| **Pozo** | Descarte boca arriba. Inicia con la carta superior volteada. | — | `14` §4, §6 |
| **Mazo** | Cartas boca abajo para robar. | Si se agota: reciclado propuesto ⚠️ *pendiente de validación.* | `14` §6 |
| **Descarte** | Terminar el turno dejando una carta en el pozo. | El turno termina con siete cartas. | `14` §6 |
| **Corte / cerrar** | Finalizar la mano y activar el recuento. Requiere al menos un ligue de 4+ cartas y ≤ 5 puntos sueltos. | Descarte boca abajo para identificarlo. No antes de la primera vuelta completa. | `14` §7 |
| **Cartas sueltas** | Cartas no ligadas tras el acomodado. Valores: as 1, 2–7 su valor, sota 8, caballo 9, rey 10. | Suman al puntaje acumulado. | `14` §9 |
| **Acomodado** | Fase tras el corte: los demás encajan cartas sueltas en ligues expuestos de otros. | No se habilita en cierre perfecto (−10). | `14` §8 |
| **Cierre perfecto / −10** | Cortar con todas las cartas ligadas: −10 puntos y sin acomodado. | Registrado como cierre perfecto. | `14` §10 |
| **Conga sucia** | Conga con comodín (variante de 50 cartas). Fuera del MVP. | — | `14` §10 |
| **Eliminación** | Quien llega o supera 100 puntos queda eliminado. Gana el último por debajo del límite. | ⚠️ *Desempate si el que corta también supera 100: pendiente.* | `14` §11 |
| **Acomodado omitido** | Caso en que quien corta tiene −10: se salta la fase de acomodado. | — | `14` §8, §10 |

## Términos de plataforma

| Término | Definición | Ref. |
|---|---|---|
| **Reglaset / GameRuleset** | Versión inmutable de un reglamento (draft → beta → active → deprecated). Cada partida guarda su `ruleset_id`. | `05`, `10` |
| **Feedback de reglas** | Reporte post-partida asociado a la versión jugada. Nunca cambia reglas automáticamente. | `05`, `10` |
| **Sala / Room** | Contenedor de una partida: `waiting → ready → in_progress → paused/completed/cancelled/expired`. | `05` |
| **Fichas** | Moneda virtual del MVP. Sin compra, sin apuesta, sin retiro. | `07` |
| **Departamento** | Identidad del jugador (19 opciones). Cambio cada 30 días. No limita con quién juega. | `01`, `03` |
