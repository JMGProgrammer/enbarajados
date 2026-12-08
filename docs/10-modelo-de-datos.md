# 10 — Modelo de datos inicial

Este documento describe entidades conceptuales. Los tipos, índices y restricciones finales se definirán durante el diseño de base de datos.

## Entidades

### User
- id
- email
- password_hash nullable si usa OAuth
- created_at
- status
- email_verified_at

### AuthAccount
- id
- user_id
- provider (email, google)
- provider_account_id
- created_at

### Profile
- user_id
- username
- display_name
- avatar_id
- department_id
- department_changed_at
- privacy_settings
- created_at
- updated_at

### Department
- id
- name
- slug
- map_feature_id

Contiene los 19 departamentos de Uruguay.

### Game
- id
- slug
- name
- description
- deck_type
- status
- supported_player_min
- supported_player_max

### GameVariant
- id
- game_id
- slug
- name
- rules_version
- configuration_schema

### Room
- id
- game_variant_id
- host_user_id
- room_code
- visibility
- status
- configuration
- created_at
- started_at
- finished_at

### RoomPlayer
- room_id
- user_id
- seat
- team
- status
- joined_at
- disconnected_at

### Match
- id
- room_id
- game_variant_id
- status
- result
- started_at
- finished_at
- rules_version

### MatchParticipant
- match_id
- user_id
- team
- result

### EconomyWallet
- user_id
- currency_type (inicialmente Fichas)
- balance

### EconomyTransaction
- id
- user_id
- currency_type
- amount
- reason
- reference_type
- reference_id
- idempotency_key
- created_at

### UserProgress
- user_id
- xp
- level
- updated_at

### Achievement / UserAchievement
Logros disponibles y logros desbloqueados por usuario.

### Friendship
- requester_id
- addressee_id
- status
- created_at

### Reaction
- id
- match_id
- sender_user_id
- reaction_type
- created_at

### Report
- id
- reporter_id
- reported_user_id
- category
- context
- status
- reviewed_by
- created_at
- resolved_at

## Relaciones

- User tiene un Profile y uno o más AuthAccount.
- Profile pertenece a Department.
- Game tiene una o más GameVariant.
- Room utiliza GameVariant y tiene RoomPlayer.
- Room puede producir un Match.
- Match tiene MatchParticipant.
- EconomyTransaction pertenece a User.
- User tiene UserProgress.
- User puede desbloquear Achievement.
- Friendship relaciona dos usuarios.
- Reaction pertenece a una partida y un remitente.
- Report registra una denuncia.

## Integridad

- Username y email únicos según política.
- Código de sala único mientras esté activa.
- Un jugador no ocupa dos asientos en una sala.
- Transacciones económicas inmutables; corregir mediante compensación.
- Resultados finalizados no se sobrescriben sin procedimiento auditado.
- Cambio de departamento sujeto a una espera de 30 días.
- El cliente nunca modifica directamente saldos o resultados.

## Índices a considerar

- User.email.
- Profile.username.
- Profile.department_id.
- Room.room_code.
- Room.status y created_at.
- Match.game_variant_id y finished_at.
- EconomyTransaction.user_id y created_at.
- Friendship.requester_id / addressee_id.

## Futuro competitivo

Las entidades PlayerRating y Season se incorporarán cuando se apruebe el lanzamiento de ELO y rankings. No son necesarias para el MVP.


## Versionado de reglas y reportes

Agregar o contemplar las siguientes entidades:

### GameRuleset
- `id`
- `game_id`
- `version`
- `name`
- `status` (draft, beta, active, deprecated)
- `rules_document_path`
- `created_at`
- `activated_at`

### Match
Cada partida debe registrar `ruleset_id` y una copia o referencia inmutable de la configuración efectiva.

### RuleFeedback
- `id`
- `match_id`
- `user_id`
- `ruleset_id`
- `rating` (correct, incorrect, regional_variant, unsure)
- `category` (cards, scoring, turns, ending, other)
- `comment`
- `department_snapshot` (opcional; solo el departamento del perfil al momento del reporte)
- `status` (new, reviewing, accepted, rejected, duplicate)
- `created_at`
- `reviewed_at`

Los reportes no modifican el reglamento automáticamente. Las decisiones aceptadas se convierten en cambios documentados y una nueva versión de `GameRuleset`.
