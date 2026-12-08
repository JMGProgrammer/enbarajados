# 06 — Competitivo y rankings

## Estado del lanzamiento

**ELO, Glicko-2, matchmaking competitivo y rankings no forman parte del lanzamiento inicial.**

Se incorporarán cuando exista una cantidad suficiente de jugadores activos para sostener colas competitivas y clasificaciones útiles.

La interfaz y el modelo de datos pueden contemplar su futura incorporación, pero no se deben mostrar rankings vacíos ni divisiones sin actividad real.

## Etapa inicial

- Partidas casuales.
- Mesas privadas.
- Estadísticas básicas.
- Historial de partidas.
- Métricas de uso para evaluar cuándo lanzar competitivo.

Las partidas casuales no modifican un rating oculto ni generan penalizaciones competitivas.

## Criterios para habilitar competitivo

Antes de lanzar ELO se deben evaluar:
- Usuarios activos por juego.
- Partidas completadas por día y franja horaria.
- Tiempo medio de espera.
- Distribución de habilidad observable.
- Capacidad de formar partidas sin repetir siempre los mismos oponentes.
- Estabilidad de reglas y resultados.

El umbral numérico se definirá con datos de beta; no se fija arbitrariamente.

## Diseño futuro del rating

Evaluar ELO o Glicko-2. Cada juego y modalidad competitiva tendrá rating independiente.

Ejemplos futuros:
- Truco 1 vs 1.
- Truco 2 vs 2.
- Conga.

No comparar directamente ratings de juegos diferentes.

## Rankings futuros

- Nacional.
- Departamental.
- Amigos.
- Temporada.

Las estadísticas de volumen (victorias, partidas jugadas) no deben confundirse con el ranking de habilidad.

## Temporadas futuras

Propuesta a evaluar: ciclos mensuales o bimestrales. Definir duración, colocación, ajustes de rating, recompensas y tratamiento de inactividad cuando se acerque la implementación.

## Integridad competitiva futura

- Solo partidas válidas cuentan para rating.
- Detectar colusión y resultados repetidos sospechosos.
- Registrar abandonos.
- Permitir reportar partidas.
- Mantener historial auditable de cambios de rating.
- No vender rating ni ventajas competitivas.

## Departamento

El usuario puede cambiar su departamento una vez cada 30 días. Cuando existan rankings departamentales, se deberá establecer cómo se atribuyen las partidas anteriores y cómo se evita la manipulación de posiciones.
