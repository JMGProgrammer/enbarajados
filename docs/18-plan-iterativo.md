# 18 — Plan iterativo

**Versión:** 1.0  
**Fecha:** 2026-12-07  
**Estado:** I1, I2 e I3 completadas (2026-12-08); I0 pendiente de validación con jugadores.  
**Relacionado:** `11-roadmap-y-mvp.md` (fases y criterios de salida), `17-tech-stack.md` (stack y ADRs), `12-decisiones-pendientes.md` (D1–D14).

Este plan desglosa las fases del doc `11` en iteraciones cortas, cada una con entregable verificable y criterio de salida (DoD). No reemplaza al roadmap: lo operativiza.

---

## Reglas de las iteraciones

1. Una iteración termina solo con **CI verde**: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`.
2. El entregable es **verificable** (comando que corre, prueba que pasa, documento que existe). Nada de "avanzado en…".
3. Si una iteración crece demasiado, se divide; si aparece trabajo no previsto, se registra aquí o en el doc `12`, no se mete "por si acaso".
4. Las decisiones pendientes (D1–D14) se resuelven en su iteración o se escalan; nunca se convierten en requisito en silencio (doc `12` §Criterio).
5. **I0 es un gate para los motores** (I5+), no para el tooling: I1–I3 avanzan en paralelo.

---

## Estado

| Iter | Nombre | Estado | Nota |
|---|---|---|---|
| I0 | Validar reglamentos | ⬜ Pendiente | Requiere jugadores uruguayos (D1/D2) |
| I1 | Monorepo + tooling | ✅ Completada | 2026-12-07: pnpm + Turborepo, TS 6 strict, ESLint/Prettier, 9 tests, CI. Ver §I1 |
| I2 | Shell + auth | ✅ Completada | 2026-12-08: better-auth (email+contraseña), registro/login/perfil, departamento con cooldown 30 días. Google, D3 y mapa interactivo pospuestos (ver §I2) |
| I3 | Datos + catálogo | ✅ Completada | 2026-12-08: Prisma 7 + PostgreSQL, migración `init`, seed (19 departamentos, 2 juegos), API y catálogo navegable. Ver §I3 |
| I4 | Salas + realtime | ⬜ | Depende I2, I3 |
| I5 | Truco vertical slice | ⬜ | Depende I0, I4 |
| I6 | Truco completo | ⬜ | Depende I5 |
| I7 | Motor Conga | ⬜ | Depende I0, I5 |
| I8 | Economía (Fichas/XP) | ⬜ | Depende I5 |
| I9 | Beta cerrada | ⬜ | Depende I6–I8 |

---

## I0 — Validar reglamentos (gate)

**Objetivo:** congelar `Truco uruguayo v1.0` y `Conga v1.0` con reglas sin puntos abiertos.

**Entregables:**
- Respuestas a D1 (Truco: tabla de flor, falta envido en malas, sentido de reparto, alcance 1v1/2v2, timeouts) y D2 (Conga: as de oros suelto, orden de secuencia, jugadores, corte, acomodado, reciclado).
- Docs `13` y `14` actualizados con versión congelada y fecha.
- Casos de prueba derivados: los ejemplos de §14 (doc 13) y §13 (doc 14) pasan a ser la suite base.

**DoD:** ambos reglamentos en estado "congelado"; ningún punto marcado como pendiente/bloqueante sin dueño y fecha.

**Nota:** este gate requiere personas, no código. Se puede estirar en el tiempo sin frenar I1–I4.

---

## I1 — Monorepo + tooling

**Objetivo:** repo que compila, lintea y testea desde el primer día.

**Entregables:**
- `pnpm` + `Turborepo`: `apps/web`, `apps/server`, `packages/{shared,game-core,ui}` esqueletados.
- TypeScript **strict** compartido (`tsconfig.base.json`).
- ESLint + Prettier con reglas fijadas.
- Vitest configurado (un test de humo por paquete).
- GitHub Actions: `lint → typecheck → test → build` en cada PR.
- `apps/web`: Vite + React renderiza una página placeholder.
- `apps/server`: Fastify con `GET /health`.
- `AGENTS.md`: línea de verificación actualizada con los scripts reales.

**DoD:** en un clone limpio: `pnpm install && pnpm lint && pnpm typecheck && pnpm test && pnpm build` pasa; CI verde en GitHub; `pnpm dev` levanta web y server.

---

## I2 — Shell + auth

**Objetivo:** usuario puede registrarse, entrar y ver su perfil.

**Entregables:**
- `better-auth` con email+contraseña y Google OAuth (ADR-003).
- Páginas: registro, login, perfil, recuperar contraseña.
- Selección de **departamento** con mapa interactivo de los 19 (assets en `assets/`).
- Cooldown de cambio de departamento (30 días) implementado server-side.
- Esquemas Zod de sesión/perfil en `packages/shared`.

**DoD:** registro y login completos con ambos métodos; el departamento se persiste y respeta el cooldown; sesión persiste entre visitas.

**Bloquea:** D3 (verificación de correo) — resolver o posponer explícitamente.

**Estado: ✅ Completada (2026-12-08) + endurecimiento de cuentas (mismo día):**
- Email + contraseña funcionando (registro, ingreso, sesión por cookie, perfil).
- **D3 resuelto: verificación de correo obligatoria** con Resend (D12): el registro no crea sesión, `/verificar-email` canjea el token con auto-ingreso, y entrar sin verificar reenvía el correo. Sin API key (dev/CI) los correos salen por consola con el link.
- **Recuperar contraseña funcionando**: `/recuperar` (pide correo, respuesta única para no revelar cuentas) → `/restablecer` (token de 1 hora).
- **Rate limiting activo en todos los entornos** (login 5/min, registro 3/min, recuperación 3/min) con IP por `x-forwarded-for`.
- **Google OAuth pospuesto**: falta `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (no inventar credenciales).
- **Mapa interactivo → selector de lista**: no había SVG/geojson de Uruguay en el repo; se usa el `<select>` de los 19 (`DepartmentSelect`, la «alternativa textual al mapa» del doc 03). El mapa interactivo queda como pendiente hasta contar con el asset.
- Cooldown D5: el contador inicia en el registro del perfil (post-verificación), después cada 30 días. «Si puede jugar mientras espera» sigue abierto en D5.
- Detalle técnico: better-auth montado reconstruyendo el `Request` de fetch en `/api/auth/*` (Fastify 5 no tiene `bodyParser` por ruta); `modelName` mapea `User`/`Session`/`AuthAccount`/`Verification`; `User.emailVerified` es `Boolean` (better-auth lo exige). Ver doc 17 §6.

---

## I3 — Datos + catálogo

**Objetivo:** modelo de datos vivo y catálogo navegable.

**Entregables:**
- Prisma 7 + PostgreSQL con adapter `@prisma/adapter-pg` (trampas del doc `17` §5 aplicadas).
- Migraciones de las entidades del doc `10` (User, AuthAccount, Profile, Department, Game, GameVariant, Room, Match…).
- Seed: 19 departamentos + juegos Truco y Conga con sus variantes y `ruleset` inicial.
- Página de catálogo con detalle de juego y referencia al reglamento vigente.
- `GameRuleset` con estado `draft` apuntando a los docs `13`/`14`.

**Alcance de entidades:** I3 migra User, AuthAccount, Profile, Department, Game, GameVariant, GameRuleset, Room, RoomPlayer, Match y MatchParticipant. Las entidades de economía (`EconomyWallet`, `EconomyTransaction`, `UserProgress`) llegan en I8 y las de comunidad/moderación (`Friendship`, `Reaction`, `Report`, `RuleFeedback`) en I9.

**DoD:** `prisma migrate dev` corre limpio desde cero; seed reproducible; catálogo lee de BD.

---

## Ajustes visuales del front (2026-12-08)

Trabajo no previsto, registrado según §Reglas.3: el usuario pidió que el sitio parezca una web para jugar, no una landing informativa.

- Tema «lobby de juego»: fondo de fieltro (mesa pixelada oscurecida), tipografía Press Start 2P, botones chunky (`.btn-game`) y acento oro sobre la paleta del doc 02.
- Home: escudo `assets/logo/enbarajados-logo-primary.png` — su padding transparente (24% arriba/abajo, medido píxel por píxel) se recorta con contenedor `aspect-[2048/1067]` + margen negativo, para que el subtítulo quede pegado al logo; abanico de cartas españolas y tarjetas de juego.
- Header: sin marca — la identidad vive en el hero con el `logo-primary`. Navegación centrada y cuenta a la derecha. *Opción anotada para un futuro rediseño: eliminar el header por completo* (sus secciones son su razón de ser; el usuario la dejó como posibilidad). Sin marca no hay link al home desde páginas internas.
- Correcciones de contraste: textos dentro de tarjetas blancas fijados a `text-neutral-900` (heredaban el marfil del `body`); slug del home corregido a `truco-uruguayo`.
- **Tematización total (2026-12-08, commit `75f1430`):** el tema del lobby llegó a *todas* las páginas — catálogo, detalle, registro, ingreso, perfil, recuperación, reset y verificación. Clases compartidas en `index.css`: `.panel-game` (panel oscuro con borde duro), `.input-game` (input oscuro, foco en oro), `.badge-game` (ficha pixel de variantes/reglas). Cero tarjetas blancas de SaaS en todo el front. Los links del header ahora también son pixel (`font-pixel`). Decisión del usuario: «misma temática para todo o nada».
- **Smoke e2e del flujo de correo: 7/7** — registro (sin sesión, `emailVerified: false`) → link por consola → verify-email (cookie + `emailVerified: true`) → request-password-reset → reset-password → login con la clave nueva. Server bajado al terminar.

---

## I4 — Salas + realtime

**Objetivo:** jugadores se conectan, crean/entran salas y ven presencia en tiempo real.

**Entregables:**
- Fastify + Socket.IO con contrato **Zod** del doc `16` (intenciones y eventos).
- Ciclo de vida de sala completo: `waiting → ready → in_progress → …` (doc `05`).
- Códigos privados, límite de jugadores por variante, expulsar (D6).
- Presencia, reconexión con ventana, `action_id` idempotente, `seq` ordenado.
- Test de integración multi-cliente: dos sockets juegan una sala de prueba.

**DoD:** dos navegadores crean sala por código, se conectan, se ven en presencia y sobreviven a un refresh con reconexión; contrato validado por Zod en ambos extremos.

---

## I5 — Truco vertical slice

**Objetivo:** primer juego real, mínimo pero completo, en el canvas.

**Entregables:**
- `packages/game-core`: interfaces de motor (crear estado, validar/aplicar acción, turno, puntaje, eventos públicos/privados) — doc `09` §Motores.
- `packages/game-truco`: reparto, muestra, piezas, jerarquía, tres bazas, resolución de pardas, tanteador a 30 (doc `13` §3–7, §12). **Sin envido/flor/gritos todavía.**
- Property-based tests con `fast-check`: sin cartas repetidas, muestra fuera de juego, toda secuencia legal es aceptada, empates según mano.
- Mesa **Canvas2D**: repartir, jugar carta, animación de baza, marcador (capas `scene → layout → render → input`, doc `17` §2).
- Partida 1v1 completa persistida en `Match` con `ruleset_id`.

**DoD:** dos clientes juegan una partida completa de 30 puntos 1v1; tests de reglas del doc `13` §14 (casos aplicables) en verde; servidor rechaza toda jugada ilegal.

**Requiere:** I0 congelado para Truco + I4.

---

## I6 — Truco completo

**Objetivo:** Truco uruguayo con todas sus mecánicas.

**Entregables:**
- Envido (cálculo, cantos, falta envido), flor (incluida la tabla de respuestas) y gritos Truco/Retruco/Vale cuatro con alternancia (doc `13` §8–10).
- Irse al mazo; orden de cobro (§11).
- Modalidad 2v2 con asientos y equipos.
- UI de cantos y resolución en canvas/HUD; reacciones rápidas (D8).
- Suite completa de casos doc `13` §14.

**DoD:** partida 2v2 con envido, flor y gritos completa; todos los casos de prueba del reglamento en verde.

---

## I7 — Motor Conga

**Objetivo:** segundo juego con su mesa.

**Entregables:**
- `packages/game-conga`: robo, descarte, ligues, corte, acomodado, puntuación, eliminación a 100, conga natural (doc `14`).
- Comodín (as de oros) con las validaciones del doc `14` §5.4 — **sin inventar** el valor pendiente de D2.
- Mesa canvas propia (reutiliza capas de I5): pozo, mazo, ligues expuestos.
- Property-based tests + suite doc `14` §13.

**DoD:** partida 2–4 jugadores completa con corte y eliminación; casos del reglamento en verde; punto D2 pendiente resuelto antes de congelar.

---

## I8 — Economía (Fichas/XP)

**Objetivo:** progresión confiable y no manipulable desde cliente.

**Entregables:**
- `EconomyWallet` + `EconomyTransaction` inmutable con `idempotency_key` (doc `10`).
- Recompensas por partida (XP y Fichas) calculadas **solo en servidor**.
- `UserProgress` (xp/nivel) e historial/estadísticas básicas.
- Anti-manipulación: ningún endpoint permite saldo negativo ni montos del cliente.

**DoD:** ledger sin desbalances en tests de integración (reintentos idempotentes); recompensas visibles en perfil; pruebas de abuso fallan como se espera.

---

## I9 — Beta cerrada

**Objetivo:** producto jugable end-to-end para testers reales.

**Entregables:**
- Reacciones rápidas (D8), reportes y moderación mínima (doc `08`).
- Panel administrativo mínimo (users, salas, reportes).
- Métricas del doc `01` (registro → primera partida, retención 1/7/30, abandono).
- Feedback de reglamento post-partida (doc `05` §Versionado) → `RuleFeedback`.
- Observabilidad: logs estructurados, errores, backups (doc `09`).
- D12 resuelto: hosting, dominio, correo transaccional.

**DoD:** beta con jugadores externos jugando partidas completas, sin errores críticos, con métricas y feedback de reglas llegando.

---

## Fuera del plan (post-MVP)

ELO/rankings (doc `06`), matchmaking competitivo, gemas/pagos, chat, torneos, bots, móvil, más juegos — según doc `11` Fases 5–6.
