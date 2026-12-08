# 09 — Arquitectura técnica propuesta

## Objetivo

Construir una plataforma web mantenible, con partidas en tiempo real y motores de juego independientes. Evitar una arquitectura distribuida innecesaria para el MVP.

## Stack confirmado

**Fecha de decisión:** 2026-12-07 (ver §Registro de decisiones de stack al final).

| Capa | Tecnología | Notas |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite | Shell de app: auth, perfil, catálogo, lobby, HUD |
| Rendering de la mesa | **Canvas2D nativo** (TS + requestAnimationFrame) | Sin librerías de rendering; ver §Rendering |
| Estilos | Tailwind CSS | |
| Estado global | Zustand | |
| Backend | Fastify + TypeScript | Sobre Express: rendimiento y validación por esquemas |
| API | REST para operaciones generales | |
| Tiempo real | Socket.IO | Rooms, reconexión y acks (requeridos por el doc `16`) |
| Validación | **Zod** en `packages/shared` | Un solo esquema valida REST, WS y tipos del cliente |
| Base de datos | PostgreSQL | |
| ORM | **Prisma 7** | Driver adapter obligatorio; ver notas de la bóveda |
| Auth | **better-auth** | Email + Google OAuth + sesiones; ver §Autenticación |
| Cache/presencia | Redis cuando sea necesario | |
| Testing | Vitest + fast-check + Playwright | Property-based para reglas de cartas |
| Monorepo | pnpm workspaces + Turborepo | |
| Repositorio | Git + GitHub | |

## Arquitectura lógica

### Frontend
- Aplicación web.
- Gestión de sesión.
- Navegación.
- Componentes de interfaz.
- Renderizado de salas y juegos.
- Cliente realtime.
- Mapa de departamentos.
- Accesibilidad y responsive.

### Backend
- Auth: email y Google.
- Users / Profiles.
- Departments.
- Game Catalog.
- Rooms.
- Casual Matchmaking, si se incluye búsqueda automática.
- Game Engines.
- Economy.
- Achievements.
- Social / Reactions.
- Moderation.
- Admin.

El módulo competitivo se añadirá en una fase posterior.

## Rendering: React + Canvas2D (híbrido)

La mesa de juego **no** se dibuja con DOM. Se usa una arquitectura híbrida:

```text
React (shell)                      Canvas2D (mesa)
├── login / registro               ├── cartas en mano y en mesa
├── perfil y departamento          ├── animaciones de reparto y jugada
├── catálogo y lobby               ├── hit-testing (click/touch sobre cartas)
├── HUD y modales                  ├── efectos de turno y cantos
└── <TableCanvas />  ───────────►  └── bucle requestAnimationFrame
```

Reglas:

- React nunca re-renderiza la mesa; el canvas solo recibe comandos (`deal`, `play_card`, `set_turn`...).
- El canvas solo dibuja estado ya validado por el servidor (doc `05`).
- Separación de capas dentro del canvas: `scene → layout → render → input`.
- Hit-testing propio: las cartas se representan como rectángulos/áreas de interés, no como elementos HTML.
- La accesibilidad del shell (login, lobby, HUD) es responsabilidad de React; la mesa necesita alternativas de texto para lectores de pantalla (resumen de estado por evento).
- Escalado: resolución lógica fija con `devicePixelRatio` y `resize` observer; responsive del canvas prioriza PC/web (doc `11`).

**Descartado:** PixiJS (dependencia extra innecesaria para 40 cartas 2D) y DOM puro (menos control y peor rendimiento con animaciones).

## Organización sugerida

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

Herramientas: **pnpm workspaces** + **Turborepo** (`turbo build lint test`), TypeScript strict en todos los paquetes.

## Autenticación

**Decisión:** `better-auth` sobre Fastify.

Soporta de serie:
- Email y contraseña (hash interno, políticas de fortaleza).
- Google OAuth.
- Sesiones persistentes con cookies seguras.
- Verificación de correo y recuperación de contraseña.

Pendiente (D3) antes de producción: confirmar si el correo se verifica antes de jugar y cómo se vincula una cuenta Google con una cuenta email existente. Definir también protección contra abuso (rate limit de login, detección de fuerza bruta).

## Motores de juego

Cada juego implementa una interfaz común:
- Crear estado inicial.
- Repartir.
- Validar acción.
- Aplicar acción.
- Determinar siguiente turno.
- Calcular puntuación.
- Determinar fin de ronda y partida.
- Producir eventos públicos y privados.

La lógica específica permanece en servidor.

## API y realtime

REST:
- Registro y login.
- Perfil.
- Catálogo.
- Historial.
- Economía.
- Amigos y bloqueos.

WebSocket:
- Entrar y salir de sala.
- Presencia.
- Acciones de partida.
- Actualizaciones de estado.
- Reacciones rápidas.

## Seguridad

- Hash de contraseñas con algoritmo apropiado.
- OAuth seguro.
- Cookies seguras o estrategia de tokens bien definida.
- Validación de entrada en servidor.
- Autorización por recurso.
- Rate limiting.
- Protección CSRF cuando aplique.
- Protección XSS y políticas de contenido.
- Secretos fuera del repositorio.
- Logs sin contraseñas ni tokens.
- Backups y pruebas de restauración.

## Observabilidad

- Logs estructurados.
- Seguimiento de errores.
- Métricas de latencia y desconexión.
- Métricas de creación y finalización de salas.
- Backups automáticos.
- Entornos separados.
- Migraciones versionadas.
- CI para lint, tests y build.

No iniciar con microservicios. Un backend modular y un servicio realtime pueden ser suficientes para el MVP.

## Registro de decisiones de stack

| ID | Decisión | Fecha | Alternativas descartadas |
|---|---|---|---|
| ADR-001 | Mesa de juego en **Canvas2D nativo** + shell React | 2026-12-07 | PixiJS (dependencia innecesaria), DOM pero (menos control/rendimiento) |
| ADR-002 | ORM **Prisma 7** con PostgreSQL | 2026-12-07 | Drizzle, SQL crudo con `pg` |
| ADR-003 | Auth con **better-auth** (email + Google) | 2026-12-07 | Auth.js (pensado para Next), Passport + JWT manual |
| ADR-004 | Backend **Fastify**, validación **Zod** compartida | 2026-12-07 | Express, NestJS |
| ADR-005 | Monorepo **pnpm workspaces + Turborepo** | 2026-12-07 | Nx, lerna, sin monorepo |

### Notas de implementación Prisma 7 (aplicar desde el inicio)

De la nota de bóveda `Prisma-7-SQLite` (trampas breaking de Prisma 7):

1. Driver adapter **obligatorio** (`@prisma/adapter-pg` para PostgreSQL).
2. `prisma generate` **explícito** tras cada `migrate dev` (ya no lo hace solo).
3. Config en `prisma.config.ts` con `defineConfig`, no URL en el schema; exportar `DATABASE_URL` al usar el CLI.
4. Cuidado con `npm install prisma` resolviendo versiones RC como latest: fijar `prisma@^7`.
5. Campos `Json`: sin `@default("{}")` en SQLite; en PostgreSQL verificar defaults equivalentes.
