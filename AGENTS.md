# AGENTS.md

Plataforma web uruguaya de juegos de cartas (Truco uruguayo y Conga). Mercado: Uruguay exclusivo.

- **Stack confirmado (ADR-001…005, 2026-12-07):** React 19 + Vite + **Canvas2D** para la mesa · Fastify + Socket.IO · Prisma 7 + PostgreSQL · better-auth (email + Google) · Zod compartido · pnpm + Turborepo · Vitest + fast-check. Fuente única y trampas de Prisma 7: `DOCUMENTACION-v1.2/17-tech-stack.md`.
- **Estado y decisiones:** fuente canónica en `DOCUMENTACION-v1.2/` (leer `README.md` y `12-decisiones-pendientes.md` primero). No inventar reglas: si un punto figura como pendiente/bloqueante, preguntar.
- **Reglamentos:** `13-reglamento-truco-uruguayo.md` y `14-reglamento-conga.md` son la especificación. Glosario en `15-glosario-uruguayo.md`. Versionado de reglas: ver docs `05` y `10` (GameRuleset).
- **Reglas duras:** servidor autoritativo (nunca confiar en el cliente); sin chat de texto en el MVP; sin apuestas ni dinero real; sin ELO/rankings en el MVP.
- **Verificación:** `pnpm lint && pnpm typecheck && pnpm test && pnpm build` en la raíz (Turborepo, 5 paquetes). `pnpm dev` levanta web (5173) y server (3001). CI en GitHub Actions corre lo mismo.
