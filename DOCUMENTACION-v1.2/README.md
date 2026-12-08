# ENBARAJADOS — Documentación del producto

**Versión:** 1.2  
**Fecha:** diciembre de 2026  
**Estado:** producto definido; reglamentos base documentados y pendientes de validación con jugadores uruguayos.

## ¿Qué es ENBARAJADOS?

ENBARAJADOS es una plataforma web uruguaya para jugar online a juegos de cartas populares en Uruguay. Combina partidas casuales, mesas privadas, comunidad y progresión, con una identidad local construida alrededor de los 19 departamentos.

**Tagline:** «Uruguay se reparte.»

## Decisiones confirmadas

| Área | Decisión |
|---|---|
| Juegos del lanzamiento | Truco uruguayo y Conga |
| Modalidades iniciales | Casual y mesas privadas |
| Registro | Email y Google |
| Economía inicial | Fichas y XP |
| Comunicación | Reacciones rápidas, sin chat |
| ELO y rankings | Posteriores, cuando haya suficientes jugadores |
| Cambio de departamento | Una vez cada 30 días |
| Dirección visual | Clásica: verde, marfil y madera |
| Plataforma prioritaria | PC / web; móvil después |
| Mercado | Uruguay exclusivamente |

## Documentación

| Documento | Contenido |
|---|---|
| `01-vision-y-producto.md` | Visión, misión, propuesta de valor y alcance |
| `02-identidad-de-marca.md` | Naming, personalidad, tono y dirección visual |
| `03-experiencia-y-flujos-ux.md` | Navegación, registro, mapa de departamentos y experiencia |
| `04-catalogo-y-reglas-de-juego.md` | Catálogo, variantes y criterios para publicar juegos |
| `05-multijugador-y-motor-de-juego.md` | Salas, turnos, autoridad del servidor y estados |
| `06-competitivo-y-rankings.md` | Estrategia futura de rating y rankings |
| `07-economia-y-progresion.md` | Fichas, XP, tienda y recompensas |
| `08-comunidad-y-moderacion.md` | Amigos, reacciones, reportes y seguridad |
| `09-arquitectura-tecnica.md` | Arquitectura: módulos, autenticación, API, seguridad, observabilidad |
| `10-modelo-de-datos.md` | Entidades y relaciones iniciales |
| `11-roadmap-y-mvp.md` | Fases, entregables y criterios de salida |
| `12-decisiones-pendientes.md` | Cuestiones todavía abiertas |
| `13-reglamento-truco-uruguayo.md` | Reglamento funcional base para implementar Truco uruguayo |
| `14-reglamento-conga.md` | Reglamento funcional base para implementar Conga |
| `15-glosario-uruguayo.md` | Términos de Truco y Conga con definición, regla y referencia |
| `16-contrato-de-eventos.md` | Contrato REST y WebSocket: intenciones, eventos, payloads y visibilidad |
| `17-tech-stack.md` | Stack confirmado (ADR-001…005), rendering, monorepo, datos, auth y testing |
| `18-plan-iterativo.md` | Iteraciones I0–I9 con entregables, DoD y estado |

## Qué cambia en v1.2

- Se incorporan dos reglamentos independientes y detallados para los juegos del MVP.
- Se adopta como base del Truco la baraja española de 40 cartas con muestra, piezas, matas, envido, flor y gritos.
- Se adopta como base de Conga la variante documentada por El Abrojo: siete cartas, as de oros como comodín, corte con hasta cinco puntos sueltos y partida por eliminación a 100 puntos.
- Se explicitan las discrepancias entre fuentes y las reglas que necesitan validación presencial/comunitaria.
- Se agrega la necesidad de versionar reglamentos y asociar el feedback de cada partida a la versión jugada.
- Se incorpora un glosario (`15`) para unificar terminología entre reglamentos, frontend y backend.
- Se incorpora un contrato inicial de API y eventos (`16`) para habilitar desarrollo en paralelo.
- Se incorpora el tech stack confirmado (`17`) con las ADR-001…005.
- Se incorpora el plan iterativo (`18`) con iteraciones I0–I9 y criterios de salida.

## Principios

1. Uruguay es el mercado inicial y único del lanzamiento.
2. El departamento representa al jugador; no limita con quién puede jugar.
3. El servidor valida jugadas y resultados.
4. Las partidas casuales no modifican rating.
5. No habrá apuestas con dinero real ni retiro de monedas virtuales.
6. Las reglas deben documentarse, versionarse y validarse antes de publicar cada motor.
7. PC/web es la prioridad; móvil se contempla después.
8. El lanzamiento incluye Truco uruguayo y Conga.
9. Las modalidades iniciales son casuales y privadas; ELO y rankings competitivos se incorporarán más adelante.
10. La comunicación inicial utiliza reacciones rápidas, no chat de texto.
11. El feedback de reglas se recopila después de cada partida y nunca cambia el reglamento automáticamente.
