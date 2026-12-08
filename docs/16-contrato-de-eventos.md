# 16 — Contrato de API y eventos realtime

**Versión:** 1.0 — propuesta de trabajo  
**Estado:** no congelado. Los nombres y payloads son la base para desarrollar frontend y backend en paralelo; cualquier cambio debe versionarse (ver §6).  
**Relacionado:** `05-multijugador-y-motor-de-juego.md` (principios), `09-arquitectura-tecnica.md` (stack), `10-modelo-de-datos.md` (entidades).

---

## 1. Convenciones generales

- **Formato:** JSON. Claves en `snake_case`.
- **Identificadores:** UUID v4 salvo `room_code` (código humano de sala).
- **Timestamps:** ISO 8601 UTC.
- **Toda acción del cliente pasa por el servidor.** El servidor responde con `game.action_accepted` o `game.action_rejected`; nunca se asume éxito en cliente.
- **Idempotencia:** cada acción del cliente incluye `action_id` (UUID). El servidor descarta repetidos dentro de la ventana de la partida.
- **Autorización:** el servidor verifica siempre `user_id` pertenece a la sala y, cuando aplica, que sea su turno.
- **Privacidad:** los payloads separan `public_state` (visible para todos) y `private_state` (solo las cartas del destinatario). Ver §4.

### Errores (REST)

```json
{ "error": { "code": "validation_error", "message": "...", "details": {} } }
```

Códigos: `validation_error`, `unauthorized`, `forbidden`, `not_found`, `conflict`, `rate_limited`, `server_error`.

---

## 2. REST — endpoints principales

Método y ruta propuestos; auth por cookie de sesión (o Bearer, decisión D3):

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registro con email y contraseña |
| POST | `/api/auth/login` | Login con email |
| POST | `/api/auth/google` | Login/registro con Google OAuth |
| POST | `/api/auth/logout` | Cierra sesión |
| POST | `/api/auth/verify-email` | Verificación de correo (si se adopta, D3) |
| GET | `/api/me` | Usuario + perfil autenticado |
| PATCH | `/api/me/profile` | Actualiza `display_name`, `avatar_id`, `privacy_settings` |
| POST | `/api/me/department` | Cambio de departamento (cooldown 30 días → `409 conflict`) |
| GET | `/api/departments` | Lista de los 19 departamentos |
| GET | `/api/games` | Catálogo de juegos y variantes activas |
| GET | `/api/games/:slug` | Detalle de variante, reglamento y versión activa |
| POST | `/api/rooms` | Crea sala (opcional `room_code` propio) |
| GET | `/api/rooms/:code` | Estado de sala (sin datos ocultos) |
| POST | `/api/rooms/:code/join` | Une a la sala por código |
| GET | `/api/matches` | Historial del usuario (paginado) |
| GET | `/api/matches/:id` | Detalle de partida y rondas |
| GET | `/api/wallet` | Balance de Fichas |
| GET | `/api/progress` | XP y nivel |
| GET | `/api/achievements` | Logros desbloqueados |
| POST | `/api/reports` | Crea reporte de usuario o de reglas |
| POST | `/api/rules/feedback` | Feedback de reglamento post-partida |

---

## 3. Realtime — intenciones del cliente (`client → server`)

Todas viajan por WebSocket con forma común:

```json
{ "action": "game.play_card", "action_id": "uuid", "room_id": "uuid", "payload": {} }
```

| Acción | Payload | Validación en servidor |
|---|---|---|
| `room.join` | `room_code` | Sala existe, no llena, usuario no baneado |
| `room.leave` | — | — |
| `room.set_ready` | `ready: bool` | — |
| `room.start` | — | Solo host; suficientes jugadores listos |
| `game.play_card` | `card_id` | Es su turno; carta en su mano; jugada legal |
| `game.call_action` | `call_type`, `response?` | Cantos legales según turno, equipo y estado |
| `game.draw` | `source: deck\|discard` | Solo Conga; solo carta superior |
| `game.discard` | `card_id` | Es su turno; carta en su mano |
| `game.declare_cut` | — | Solo Conga; requisitos de corte cumplidos |
| `game.organize` | `placements[]` | Solo Conga; solo durante acomodado; sin romper ligues |
| `game.request_reconnect` | — | — |
| `game.send_reaction` | `reaction_type` | Catálogo D8; rate limiting |

`call_type` para Truco: `truco`, `retruco`, `vale_cuatro`, `quiero`, `no_quiero`, `envido`, `real_envido`, `falta_envido`, `flor`, `respuestas_flor…`, `me_voy_al_mazo`. La lista exacta se congela con el reglamento v1.0.

---

## 4. Realtime — eventos del servidor (`server → client`)

### 4.1 Salas

| Evento | Audiencia | Payload mínimo |
|---|---|---|
| `room.updated` | sala | `status`, `players[]`, `host_user_id`, `configuration` |
| `room.player_joined` | sala | `user_id`, `username`, `seat` |
| `room.player_left` | sala | `user_id`, `reason` |
| `room.started` | sala | `match_id`, `ruleset_id`, `variant` |

### 4.2 Partida

| Evento | Audiencia | Payload mínimo |
|---|---|---|
| `game.started` | sala | `public_state`, `private_state` por destinatario |
| `game.turn_changed` | sala | `next_turn_user_id`, `deadline_at` |
| `game.action_accepted` | sala | `action_id`, `public_state` |
| `game.action_rejected` | emisor | `action_id`, `error.code`, `error.message` |
| `game.state_sync` | destinatario | `public_state` + `private_state` (tras reconexión) |
| `game.score_updated` | sala | `scores[]`, `phase` (malas/buenas o acumulado) |
| `game.reaction_received` | sala | `user_id`, `reaction_type`, `created_at` |
| `game.completed` | sala | `result`, `participants[]`, `rewards[]` |

**Regla dura:** cada evento lleva `seq` (número de secuencia incremental por partida). El cliente descarta eventos con `seq` menor o igual al último aplicado y pide `game.state_sync` si detecta un hueco.

### 4.3 Estructura de `public_state` (Truco, ejemplo)

```json
{
  "phase": "envido",
  "hand_number": 4,
  "dealer_user_id": "uuid",
  "mano_user_id": "uuid",
  "turn_user_id": "uuid",
  "muestra": { "card_id": "12_oros" },
  "trick": { "cards": [ { "user_id": "uuid", "card_id": "1_espadas" } ], "winner": null },
  "calls": { "truco": null, "envido": null },
  "scores": [ { "user_id": "uuid", "malas": 7, "buenas": 0 } ],
  "table": { "rounds_won": { "team_a": 1, "team_b": 0 } }
}
```

### 4.4 Estructura de `private_state` (por destinatario)

```json
{ "hand": [ { "card_id": "7_espadas", "label": "7 de espadas" } ], "can_envido": true, "has_flor": false }
```

`private_state` **nunca** se incluye en eventos de audiencia general ni en `GET /api/rooms/:code`.

---

## 5. Reconexión y abandonos

1. Al desconectar: el asiento se mantiene en `waiting_reconnect` por una ventana (propuesta: **60 s**, pendiente de decisión en `05`).
2. Al reconectar con sesión autenticada: `game.state_sync` con el estado completo del destinatario.
3. Al expirar la ventana: aplica la política de abandono del juego (resultado publicado en el reglamento).
4. `action_id` evita que acciones en vuelo se apliquen dos veces tras reconectar.

---

## 6. Versionado del contrato

- El contrato tiene versión propia (`protocol_version`), independiente de la versión del reglamento.
- Cambios que rompen compatibilidad (renombrar evento, quitar campo obligatorio) incrementan la versión mayor y se anuncian en el changelog del doc.
- `ruleset_id` (versión del reglamento) viaja en `game.started` y se persiste en `Match` — ver `10-modelo-de-datos.md`.
- Los nombres de eventos acá son propuesta: congelar recién cuando arranque la Fase 2 del roadmap (`11-roadmap-y-mvp.md`).

---

## 7. Pendientes que afectan este contrato

| ID | Pendiente | Efecto |
|---|---|---|
| D3 | Verificación de correo | Endpoints de auth |
| D6 | Límite de jugadores y contraseña de sala | `POST /api/rooms` |
| D7 | Búsqueda automática casual | Posible evento `matchmaking.*` |
| D8 | Catálogo de reacciones | `game.send_reaction` |
| D10 | Amigos en MVP o no | Endpoints `/api/friends` |
| `05` | Duración de reconexión y abandono | §5 de este documento |
