# ENBARAJADOS

**«Uruguay se reparte.»**

Plataforma web uruguaya para jugar online a juegos de cartas populares en Uruguay. Partidas casuales, mesas privadas, comunidad y progresión, con identidad construida alrededor de los 19 departamentos.

**Estado:** en desarrollo. Iteraciones **I1** (monorepo + tooling) e **I3** (datos + catálogo) completadas; **I2** (shell + auth) pendiente. Documentación del producto v1.2 completa.

## Juegos de lanzamiento

- **Truco uruguayo** — baraja española de 40 cartas con muestra, piezas, matas, envido, flor y gritos.
- **Conga** — variante uruguaya de El Abrojo: siete cartas, as de oros como comodín, corte con hasta cinco puntos sueltos, partida por eliminación a 100 puntos.

## Decisiones confirmadas

| Área | Decisión |
|---|---|
| Modalidades | Casual y mesas privadas |
| Registro | Email y Google |
| Economía | Fichas y XP (sin apuestas ni dinero real) |
| Comunicación | Reacciones rápidas, sin chat |
| ELO y rankings | Posteriores, con base de jugadores suficiente |
| Dirección visual | Clásica: verde, marfil y madera |
| Plataforma | PC / web primero; móvil después |
| Mercado | Uruguay exclusivamente |

## Documentación

Toda la documentación vive en [`docs/`](docs/README.md):

- Productos y UX: docs `01`–`04`
- Multijugador, economía, comunidad: docs `05`–`08`
- Arquitectura y datos: docs `09`–`10`
- Roadmap y decisiones pendientes: docs `11`–`12`
- Reglamentos funcionales: docs `13` (Truco) y `14` (Conga)
- Glosario, contrato de eventos y tech stack: docs `15`, `16` y `17`
- Plan iterativo (I0–I9): doc `18`

## Desarrollo

Requisitos: Node 22+, pnpm y un PostgreSQL local (ver `docs/17-tech-stack.md` §5).

```bash
pnpm install
pnpm lint && pnpm typecheck && pnpm test && pnpm build   # verificación
pnpm dev                                                 # web :5173 · server :3001
```

Para tocar la base: copiá `apps/server/.env.example` a `apps/server/.env`, ajustá la cadena de conexión y corré `pnpm --filter @enbarajados/server db:migrate` (o `db:seed` para datos iniciales).

## Assets

`assets/` contiene las imágenes base de mesa y mazos (españolas y poker). Licencia MIT (ver [`LICENSE`](LICENSE)).

## Principios

1. El servidor es autoritativo: valida jugadas, resultados y economía.
2. Las reglas se documentan, versionan y validan antes de publicar cada motor.
3. El feedback de reglas se recopila por partida y nunca cambia reglamentos automáticamente.
4. Sin apuestas con dinero real ni conversión de monedas virtuales.

## Licencia

MIT © 2026 Juan Meny
