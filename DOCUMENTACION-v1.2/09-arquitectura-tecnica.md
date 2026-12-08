# 09 — Arquitectura técnica propuesta

## Objetivo

Construir una plataforma web mantenible, con partidas en tiempo real y motores de juego independientes. Evitar una arquitectura distribuida innecesaria para el MVP.

## Stack

El stack confirmado (React + Canvas2D, Fastify + Socket.IO, Prisma 7, better-auth, Zod, pnpm + Turborepo), el detalle de rendering, testing y las trampas de Prisma 7 viven en **`17-tech-stack.md`** — fuente única. Este documento conserva la arquitectura: módulos, API, autenticación, seguridad y observabilidad.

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

## Decisiones de stack (ADR)

Las ADR-001 a ADR-005 (Canvas2D, Prisma 7, better-auth, Fastify + Zod, pnpm + Turborepo) están registradas en **`17-tech-stack.md` §9**, junto con las alternativas descartadas, y las trampas de Prisma 7 en su §5.
