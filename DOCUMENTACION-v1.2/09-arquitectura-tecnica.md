# 09 — Arquitectura técnica propuesta

## Objetivo

Construir una plataforma web mantenible, con partidas en tiempo real y motores de juego independientes. Evitar una arquitectura distribuida innecesaria para el MVP.

## Stack sugerido

| Capa | Tecnología |
|---|---|
| Frontend | React + TypeScript + Vite |
| Estilos | Tailwind CSS |
| Backend | Node.js + TypeScript |
| API | REST para operaciones generales |
| Tiempo real | WebSockets / Socket.IO |
| Base de datos | PostgreSQL |
| ORM | Prisma o Drizzle |
| Cache/presencia | Redis cuando sea necesario |
| Testing | Vitest y pruebas de integración |
| Repositorio | Git + GitHub |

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

## Organización sugerida

```text
enbarajados/
├── apps/
│   ├── web/
│   └── server/
├── packages/
│   ├── shared/
│   ├── game-core/
│   ├── game-truco/
│   ├── game-conga/
│   └── ui/
├── docs/
├── infra/
└── README.md
```

## Autenticación

Soportar:
- Email y contraseña.
- Google OAuth.

Definir estrategia de sesión, verificación de correo, recuperación de contraseña, vinculación de cuentas y protección contra abuso antes de producción.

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
