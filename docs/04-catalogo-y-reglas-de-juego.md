# 04 — Catálogo y reglas de juego

## Catálogo del lanzamiento

| Juego | Baraja base | Estado documental |
|---|---|---|
| Truco uruguayo | Española de 40 cartas, con muestra | Reglamento base v1.0 documentado |
| Conga | Española de 40 cartas; as de oros como comodín | Reglamento base v1.0 documentado |

Otros juegos se evaluarán para futuras expansiones:
- Carloncho.
- Siete y medio.
- Escoba del 15.
- Chinchón.
- Casita robada.
- Otros juegos populares en Uruguay.

Carloncho permanece en investigación. No se incorporará al catálogo jugable hasta conseguir una descripción verificable de una variante reconocida por jugadores uruguayos.

## Reglamentos detallados

Los documentos `13-reglamento-truco-uruguayo.md` y `14-reglamento-conga.md` son las especificaciones funcionales de referencia para el desarrollo. Describen la variante base seleccionada, el flujo de juego, la puntuación, casos especiales, reglas digitales y pruebas de aceptación.

**Importante:** son reglamentos de trabajo derivados de fuentes públicas, no una declaración de que exista una única regla oficial nacional. La beta y el feedback de jugadores deberán confirmar las decisiones señaladas como pendientes.

## Política de variantes

Para cada juego:
- Existe una variante predeterminada y versionada.
- Las diferencias regionales se documentan como propuestas, no se mezclan automáticamente con la base.
- En mesas privadas se podrán habilitar variantes configurables cuando el motor y la UX lo permitan.
- Las partidas casuales públicas usan una configuración común para evitar resultados incompatibles.
- Cada partida guarda `game_id`, `ruleset_version` y configuración efectiva.
- Los reportes de reglas se vinculan a esa versión concreta.

## Barajas

El motor debe soportar configuraciones reutilizables:
- Baraja española de 40 cartas.
- Baraja española de 48 cartas.
- Baraja española de 50 cartas con dos comodines.
- Baraja francesa de 52 cartas, si se incorpora un juego que la requiera.

La composición exacta se define por juego. No se debe asumir que dos juegos usan la misma jerarquía, valores o comodines por compartir baraja.

## Feedback y validación comunitaria

Después de cada partida se puede preguntar:
- ¿Las reglas fueron correctas?
- ¿En tu zona se juega diferente?
- ¿Qué regla o categoría debería revisarse?
- Comentario opcional.

El feedback se almacena como reporte. No modifica reglas ni puntuaciones automáticamente. Los reportes se agrupan por juego, versión, categoría y departamento declarado por el usuario, siempre respetando privacidad y evitando inferir ubicación.

### Flujo de revisión

1. Recopilar feedback.
2. Agrupar reportes similares.
3. Revisar evidencia y fuentes.
4. Contrastar con jugadores que conozcan la variante.
5. Aprobar o rechazar el cambio.
6. Publicar una nueva versión del reglamento.
7. Mantener historial y pruebas de regresión.

## Criterios para publicar un juego

- Reglamento y variante base aprobados.
- Casos pendientes identificados y resueltos o excluidos del alcance.
- Lógica ejecutada en servidor.
- Pruebas unitarias de reglas, puntuación y casos límite.
- Partidas completas probadas.
- Desconexiones, abandonos y reconexiones gestionados.
- Interfaz comunica claramente el estado.
- Beta con jugadores reales.
- Feedback vinculado a la versión del reglamento.
