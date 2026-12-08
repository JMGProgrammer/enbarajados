# 11 — Roadmap y definición del MVP

## Estrategia

Lanzar una experiencia pequeña pero completa: dos juegos estables, registro, selección de departamento y partidas casuales y privadas confiables.

## Fase 0 — Definición

- Naming ENBARAJADOS y validación de disponibilidad.
- Identidad visual clásica.
- PRD aprobado.
- Reglas verificadas de Truco uruguayo y Conga.
- Prototipos de flujos principales.
- Decisiones técnicas.
- Modelo de datos.

Criterio de salida: reglas y alcance del MVP aprobados.

## Fase 1 — Fundación

- Frontend y backend.
- Base de datos.
- Registro con email y Google.
- Perfil.
- Mapa interactivo de departamentos.
- Restricción de cambio cada 30 días.
- Navegación principal.
- Catálogo.
- Panel administrativo mínimo.

Criterio de salida: usuario puede registrarse, elegir departamento y acceder al catálogo.

## Fase 2 — Multijugador

- Gestión de salas.
- Códigos privados.
- Presencia.
- WebSockets.
- Reconexión.
- Motor de juego reutilizable.
- Persistencia de resultados.

Criterio de salida: partida de prueba con varios clientes y resultados validados por servidor.

## Fase 3 — Juegos iniciales

- Truco uruguayo.
- Conga.
- Partidas casuales.
- Mesas privadas.
- Reglas documentadas.
- Reacciones rápidas.
- Pruebas automatizadas.

Criterio de salida: beta cerrada con partidas completas y sin errores críticos.

## Fase 4 — Progresión

- Fichas.
- XP y niveles.
- Desafíos y logros básicos.
- Cosméticos gratuitos, si el alcance lo permite.
- Historial y estadísticas.

Criterio de salida: recompensas confiables y sin posibilidad de manipulación desde el cliente.

## Fase 5 — Crecimiento competitivo

Se habilita cuando la comunidad tenga suficiente actividad:
- Medición de concurrencia y tiempos de espera.
- Diseño y calibración de rating.
- Matchmaking competitivo.
- Rankings nacionales y departamentales.
- Temporadas y divisiones.

Criterio de salida: volumen de jugadores suficiente para formar partidas razonables y sostener rankings útiles.

## Fase 6 — Expansión

- Carloncho y otros juegos.
- Torneos.
- Bots.
- Gemas y compras cosméticas, si se aprueba.
- Optimización móvil.

## MVP confirmado

### Incluido
- Web de escritorio responsive.
- Registro email y Google.
- Perfil y departamento con mapa interactivo.
- Cambio de departamento cada 30 días.
- Truco uruguayo y Conga.
- Partidas casuales.
- Mesas privadas.
- Motor autoritativo.
- Reacciones rápidas.
- Fichas y XP, al menos con progresión básica.
- Historial básico y administración mínima.

### Excluido
- ELO y rankings competitivos.
- Matchmaking competitivo.
- Gemas y pagos.
- Chat de texto y mensajes privados.
- Aplicación móvil nativa.
- Catálogo extenso.
- Bots avanzados.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Reglas locales ambiguas | Validar con jugadores y documentar |
| Poca concurrencia | Priorizar mesas privadas |
| Abandono | Reconexión y políticas claras |
| Trampas | Servidor autoritativo |
| Alcance excesivo | Mantener dos juegos en MVP |
| Economía explotable | Ledger transaccional y validación server-side |


## Hito adicional — Validación de reglamentos

Antes de iniciar la implementación completa de los motores:
1. Revisar los documentos 13 y 14 con jugadores uruguayos.
2. Resolver los puntos marcados como pendientes/bloqueantes.
3. Congelar `Truco uruguayo v1.0` y `Conga v1.0`.
4. Crear casos unitarios a partir de los ejemplos y casos límite de cada documento.
5. Ejecutar partidas de prueba con usuarios y recoger feedback por versión.
