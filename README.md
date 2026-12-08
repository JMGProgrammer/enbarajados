# ENBARAJADOS

**«Uruguay se reparte.»**

Plataforma web uruguaya para jugar online a juegos de cartas populares en Uruguay. Partidas casuales, mesas privadas, comunidad y progresión, con identidad construida alrededor de los 19 departamentos.

**Estado:** fase de definición. Documentación del producto v1.2 completa; aún no hay código.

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

Toda la documentación vive en [`DOCUMENTACION-v1.2/`](DOCUMENTACION-v1.2/README.md):

- Productos y UX: docs `01`–`04`
- Multijugador, economía, comunidad: docs `05`–`08`
- Arquitectura y datos: docs `09`–`10`
- Roadmap y decisiones pendientes: docs `11`–`12`
- Reglamentos funcionales: docs `13` (Truco) y `14` (Conga)
- Glosario, contrato de eventos y tech stack: docs `15`, `16` y `17`
- Plan iterativo (I0–I9): doc `18`

## Assets

`ASSETS/` contiene las imágenes base de mesa y mazos (españolas y poker). Licencia MIT (ver [`LICENSE`](LICENSE)).

## Principios

1. El servidor es autoritativo: valida jugadas, resultados y economía.
2. Las reglas se documentan, versionan y validan antes de publicar cada motor.
3. El feedback de reglas se recopila por partida y nunca cambia reglamentos automáticamente.
4. Sin apuestas con dinero real ni conversión de monedas virtuales.

## Licencia

MIT © 2026 Juan Meny
