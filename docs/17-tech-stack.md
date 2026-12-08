# 17 — Tech stack

**Versión:** 1.0  
**Fecha de decisión:** 2026-12-07  
**Estado:** confirmado (ADR-001…005). Fuente única del stack; el doc `09` conserva la arquitectura (módulos, API, seguridad, observabilidad) y enlaza acá.  
**Relacionado:** `09-arquitectura-tecnica.md`, `16-contrato-de-eventos.md`, `10-modelo-de-datos.md`, `11-roadmap-y-mvp.md`.

---

## 1. Tabla de stack

| Capa | Tecnología | Notas |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite | Shell de app: auth, perfil, catálogo, lobby, HUD |
| Rendering de la mesa | **Canvas2D nativo** (TS + `requestAnimationFrame`) | Sin librerías de rendering — ADR-001 |
| Estilos | Tailwind CSS | |
| Estado global | Zustand | Estado de app; la partida llega del servidor |
| Backend | Fastify + TypeScript | Sobre Express: rendimiento y validación por esquemas — ADR-004 |
| API | REST para operaciones generales | Endpoints en doc `16` §2 |
| Tiempo real | Socket.IO | Rooms, reconexión y acks — requeridos por doc `16` |
| Validación | **Zod** en `packages/shared` | Un solo esquema valida REST, WS y tipos del cliente — ADR-004 |
| Base de datos | PostgreSQL | |
| ORM | **Prisma 7** + `@prisma/adapter-pg` | ADR-002; ver §5 |
| Auth | **better-auth** | Email + Google OAuth + sesiones — ADR-003; ver §6 |
| Cache/presencia | Redis | Solo cuando haga falta (presencia global, rate limits) |
| Testing | Vitest + fast-check + Playwright | Ver §7 |
| Monorepo | pnpm workspaces + Turborepo | ADR-005; ver §3 |
| Runtime | Node.js LTS | Versión fijar al inicializar el repo |
| Repositorio | Git + GitHub + Actions | CI: lint, test, build |

---

## 2. Rendering: React + Canvas2D (híbrido) — ADR-001

La mesa de juego **no** se dibuja con DOM:

```text
React (shell)                      Canvas2D (mesa)
├── login / registro               ├── cartas en mano y en mesa
├── perfil y departamento          ├── animaciones de reparto y jugada
├── catálogo y lobby               ├── hit-testing (click/touch sobre cartas)
├── HUD y modales                  ├── efectos de turno y cantos
└── <TableCanvas />  ───────────►  └── bucle requestAnimationFrame
```

Reglas:

- React nunca re-renderiza la mesa; el canvas recibe **comandos** (`deal`, `play_card`, `set_turn`…), no JSX.
- El canvas solo dibuja estado ya validado por servidor (doc `05`).
- Capas dentro del canvas: `scene → layout → render → input`.
- Hit-testing propio: las cartas son áreas de interés (rectángulos), no elementos HTML.
- Escalado: resolución lógica fija + `devicePixelRatio` + `ResizeObserver`. Prioridad PC/web (doc `11`).
- Accesibilidad: el shell es responsabilidad de React; la mesa necesita resumen de estado en texto para lectores de pantalla.

**Descartados:** PixiJS (~200 KB extra innecesario para 40 cartas 2D) y DOM puro (menos control, peor rendimiento con animaciones).

---

## 3. Monorepo — ADR-005

```text
enbarajados/
├── apps/
│   ├── web/          # React + Vite + Canvas2D
│   └── server/       # Fastify + Socket.IO + Prisma
├── packages/
│   ├── shared/       # tipos, esquemas Zod, contrato de eventos (doc 16)
│   ├── game-core/    # interfaces comunes de motor, sin reglas específicas
│   ├── game-truco/   # reglamento Truco v1.0 (doc 13)
│   ├── game-conga/   # reglamento Conga v1.0 (doc 14)
│   └── ui/           # componentes React compartidos del shell
├── docs/
├── infra/
└── README.md
```

- TypeScript **strict** en todos los paquetes.
- Scripts raíz: `turbo lint`, `turbo test`, `turbo build` (los comandos de `AGENTS.md`).
- `packages/shared` es el **único** lugar donde vive el contrato de eventos: servidor y cliente importan los mismos tipos Zod.

---

## 4. Backend y realtime

- **Fastify** expone REST (doc `16` §2) y monta **Socket.IO** para intenciones/eventos (doc `16` §3–4).
- Toda acción pasa por validación Zod + verificación de pertenencia a sala + turno (doc `05` §Requisitos).
- Idempotencia por `action_id`; orden por `seq` (doc `16` §1, §4.2).
- Estado de partida activa en memoria (State Store) + snapshot en DB al finalizar; no se persiste cada acción.
- Los motores (`game-truco`, `game-conga`) son **puros**: sin IO, sin reloj, sin red → testeables con fast-check.

---

## 5. Datos: PostgreSQL + Prisma 7 — ADR-002

- Entidades: doc `10-modelo-de-datos.md`. Migraciones versionadas con `prisma migrate`.
- `Room.configuration` y `Match` de configuración efectiva → campos `Json` de PostgreSQL.
- `EconomyTransaction` inmutable (doc `10` §Integridad): sin `UPDATE` sobre montos; correcciones por compensación.

### Trampas de Prisma 7 (aplicar desde el inicio)

De la nota de bóveda `Prisma-7-SQLite`:

1. Driver adapter **obligatorio**: `@prisma/adapter-pg` para PostgreSQL.
2. `prisma generate` **explícito** tras cada `migrate dev` (ya no lo ejecuta solo).
3. Config en `prisma.config.ts` con `defineConfig`; el CLI no auto-carga `.env` → exportar `DATABASE_URL`.
4. Fijar `prisma@^7` (npm puede resolver RCs como latest).
5. Campos `Json`: revisar defaults (en SQLite no acepta `@default("{}")`; en PG verificar el equivalente).
6. El schema **sí necesita** el bloque `datasource db { provider = "postgresql" }`. La URL vive en `prisma.config.ts`, pero sin `provider` el CLI aborta con *"You don't have any datasource defined in your schema.prisma"* (incluso para `generate`).
7. `generate` es prerequisito de `typecheck`/`build` del server: en `turbo.json` la tarea `db:generate` está enganchada como dependencia, así un clone limpio compila sin pasos manuales. Con `DATABASE_URL` ausente, `prisma.config.ts` usa un fallback local (solo sirve para `generate`; migraciones y runtime exigen `.env`).

---

## 6. Auth: better-auth — ADR-003

- Email + contraseña (hash y políticas internas) y Google OAuth.
- Sesiones con cookies seguras; verificación de correo y recuperación de contraseña de serie.
- **D3 resuelto (2026-12-08): verificación obligatoria con Resend** (`requireEmailVerification: true`, `autoSignInAfterVerification`, reenvío al ingresar sin verificar). Sin `RESEND_API_KEY` los correos salen por consola (dev/CI). Recuperar contraseña: `/recuperar` → `/restablecer`. Google OAuth pendiente de credenciales.
- Rate limit: mejor-auth habilitado también en dev (`storage: "memory"`), reglas propias: login 5/min, registro 3/min, recuperación 3/min; IP resuelta con `x-forwarded-for` que aporta el route de Fastify.

**Trampas de la integración (aprendidas en I2):**

1. **Fastify 5 no tiene `bodyParser` por ruta** (solo por instancia): la opción se ignora silenciosamente y el stream queda consumido, mejor-auth recibe `body: undefined` y responde 400. Patrón correcto (oficial): reconstruir un `Request` de fetch con `request.body` ya parseado, llamar a `auth.handler(req)` y copiar la `Response` al `reply` (status, headers y `set-cookie` con `getSetCookie()`).
2. **El adapter Prisma exige los modelos exactos** `User`, `Session`, `Account` y `Verification`: se mapean con `user.modelName` / `session.modelName` / `account.modelName` / `verification.modelName` (nosotros: `AuthAccount` para `account`). El adapter compara el esquema esperado con el cliente generado y **lanza** `SchemaMismatchError` si falta una columna (incluidas las 6 OAuth y `scope`).
3. `emailVerified` es **`Boolean`** en better-auth, no `DateTime`.
4. Instancia **lazy** (`getAuth()`): `buildApp()` registra la ruta sin tocar `DATABASE_URL`, así los tests de CI construyen la app sin base.

---

## 7. Testing

| Nivel | Herramienta | Qué cubre |
|---|---|---|
| Unitario | Vitest | Utilidades, cálculo de tantos, orden de turnos |
| **Property-based** | **fast-check** | Motores: invariantes (sin cartas repetidas, puntajes consistentes, todo estado alcanzable es legal) |
| Contrato | Vitest + Zod | Que eventos/respuestas cumplan el doc `16` |
| Integración | Vitest + Fastify | Endpoints REST y flujo de sala |
| E2E | Playwright | Registro → sala → partida completa |
| Casos de reglas | Vitest | Los **casos mínimos** de docs `13` §14 y `14` §13 son la suite base de cada motor |

Criterio: los motores se implementan **junto con sus tests**, no después (hito del doc `11`).

---

## 8. Calidad y CI

- ESLint + Prettier (reglas a fijar al inicializar).
- TypeScript strict; `npm run typecheck` en CI.
- GitHub Actions: `lint → typecheck → test → build` en cada PR.
- Secretos solo en variables de entorno (`.gitignore` ya excluye `.env*`).

---

## 9. Registro de decisiones (ADR)

| ID | Decisión | Fecha | Alternativas descartadas |
|---|---|---|---|
| ADR-001 | Mesa en **Canvas2D nativo** + shell React | 2026-12-07 | PixiJS, DOM puro |
| ADR-002 | ORM **Prisma 7** + PostgreSQL | 2026-12-07 | Drizzle, SQL crudo con `pg` |
| ADR-003 | Auth con **better-auth** | 2026-12-07 | Auth.js, Passport + JWT manual |
| ADR-004 | Backend **Fastify** + validación **Zod** | 2026-12-07 | Express, NestJS |
| ADR-005 | Monorepo **pnpm + Turborepo** | 2026-12-07 | Nx, lerna, sin monorepo |

Cambio de una decisión: documentar un ADR nuevo con fecha y motivo; no reescribir el histórico.

---

## 10. Sin decidir aún

| Tema | Referencia |
|---|---|
| Hosting, dominio, correo transaccional, proveedor OAuth | D12 (`12-decisiones-pendientes.md`) |
| Redis: si hace falta y cuándo | Se define al medir presencia/rate limits |
| Versiones exactas de cada paquete | Fijar al inicializar el monorepo |
| Estrategia de deploy y entornos (staging/prod) | Doc `09` §Observabilidad + D12 |
