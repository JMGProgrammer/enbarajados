# 05 — Multijugador y motor de juego

## Principio

El servidor es autoritativo. El cliente muestra la mesa y envía intenciones de acción; el servidor valida, actualiza el estado y distribuye eventos.

El navegador no decide unilateralmente:
- Si una jugada es legal.
- Qué cartas tiene otro jugador.
- Quién ganó una ronda.
- La puntuación final.
- Cuántas Fichas o XP recibe una persona.

## Componentes

- Game Engine: reglas específicas.
- Room Manager: ciclo de vida de salas.
- Matchmaking casual: asignación a mesas casuales, si se implementa.
- Realtime Gateway: WebSocket.
- State Store: estado de partidas activas.
- Result Processor: persistencia de resultados y estadísticas.

## Ciclo de vida de una sala

Estados:
- `waiting`
- `ready`
- `in_progress`
- `paused`
- `completed`
- `cancelled`
- `expired`

## Acciones y eventos

El cliente envía intenciones:
- `room.join`
- `room.leave`
- `game.ready`
- `game.play_card`
- `game.call_action`
- `game.request_reconnect`
- `game.send_reaction`

El servidor emite eventos validados:
- `room.updated`
- `game.started`
- `game.turn_changed`
- `game.action_accepted`
- `game.action_rejected`
- `game.score_updated`
- `game.reaction_received`
- `game.completed`

Los nombres son propuestas iniciales para los contratos de API.

## Requisitos

- Verificar que el usuario pertenece a la sala.
- Verificar que es su turno.
- Validar acciones según las reglas.
- Evitar procesar dos veces una misma acción.
- Mantener orden consistente de eventos.
- Gestionar latencia y reconexión.
- No filtrar información oculta.
- Persistir resultados finalizados.

## Desconexiones

Propuesta:
- Mantener el asiento durante una ventana de reconexión.
- Permitir volver con sesión autenticada.
- Definir qué ocurre al expirar la ventana.
- Registrar abandono.
- Aplicar reglas de resultado publicadas para cada juego.

**Pendiente:** duración de reconexión y comportamiento tras abandono.

## Matchmaking casual

El lanzamiento no requiere matchmaking competitivo. Si se ofrece búsqueda automática casual, deberá priorizar encontrar una mesa rápidamente y evitar filtros geográficos que reduzcan demasiado la concurrencia.

Las mesas privadas con código son una modalidad confirmada del lanzamiento.

## Seguridad

- Autenticación y autorización en servidor.
- Validación de cada acción.
- Rate limiting.
- IDs de acciones para idempotencia.
- Registro de eventos importantes.
- Separación entre datos públicos y cartas privadas.
- No enviar al cliente información que no debe conocer.


## Versionado del reglamento y feedback

Cada partida debe guardar:
- Identificador del juego.
- Identificador de la variante.
- Versión exacta del reglamento.
- Configuración efectiva de la sala.
- Resultado validado por el servidor.

Los reportes posteriores a la partida se asocian a esos datos. Un cambio de reglas crea una nueva versión; nunca se reescribe retroactivamente la versión usada en partidas anteriores.

El motor debe tratar el reglamento como una máquina de estados explícita. Para Truco: reparto, muestra, cantos, bazas, resolución y tanteador. Para Conga: robo, descarte, corte, exposición de ligues, acomodado, puntuación y eliminación.
