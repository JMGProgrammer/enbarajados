# 12 — Decisiones pendientes

## Decisiones ya confirmadas

| Tema | Decisión |
|---|---|
| Nombre | ENBARAJADOS |
| Juegos iniciales | Truco uruguayo y Conga |
| Modalidades | Casual y privadas |
| Registro | Email y Google |
| Economía inicial | Fichas y XP |
| Comunicación | Solo reacciones rápidas |
| ELO | Cuando haya suficientes jugadores |
| Cambio de departamento | Una vez cada 30 días |
| Estética | Clásica: verde, marfil y madera |
| Plataforma | PC primero; móvil después |
| Mercado | Uruguay |

## Pendientes que todavía requieren definición

### D1. Reglas del Truco uruguayo
Existe un reglamento base detallado en `13-reglamento-truco-uruguayo.md`. Antes de congelarlo, validar especialmente:
- Tabla de respuestas y puntuación de flor.
- Falta envido en malas.
- Sentido del reparto y reglas de mano/pie.
- Alcance de 1 vs. 1 y 2 vs. 2 en el MVP.
- Señas y timeouts.

### D2. Reglas de Conga
Existe un reglamento base detallado en `14-reglamento-conga.md`. Son bloqueantes:
- Valor del as de oros comodín cuando queda suelto.
- Orden de secuencia, especialmente entre el 7 y las figuras.
- Número habitual de jugadores y sentido de turnos.
- Restricción temporal del corte.
- Fase de acomodado y caso especial si quien corta supera 100.
- Reciclado del mazo agotado.

### D3. Registro y verificación
Confirmar si el correo debe verificarse antes de jugar y cómo se vincula una cuenta de Google con una cuenta existente de email.

**Estado (2026-12-08): resuelto — verificación obligatoria.** Registro con `requireEmailVerification: true` + Resend (D12): sin verificar no hay sesión; el link lleva a `/verificar-email` y con `autoSignInAfterVerification` el usuario entra directo a su perfil. El reenvío ocurre al intentar ingresar sin verificar. Google OAuth sigue pendiente de credenciales.

### D4. Nombre de usuario
Definir longitud, caracteres permitidos, política de nombres duplicados y frecuencia de cambio.

### D5. Cambio de departamento
La espera está confirmada en 30 días. Falta definir si el usuario puede jugar mientras espera y cómo se atribuyen partidas históricas cuando se activen rankings departamentales.

### D6. Mesas privadas
Definir límite de participantes por juego, si las salas tienen contraseña además del código y si el anfitrión puede expulsar participantes antes de comenzar.

### D7. Partidas casuales
Definir si habrá búsqueda automática de jugadores o si al principio se accederá principalmente mediante mesas abiertas y privadas.

### D8. Reacciones rápidas
Elegir catálogo inicial, por ejemplo: saludo, buena jugada, suerte, gracias, celebración y sorpresa. Definir si se muestran a todos y cómo se silencian.

### D9. Fichas y XP
Definir cantidades, frecuencia de recompensas, límites diarios y catálogo de cosméticos. No permitir compra ni apuesta de Fichas en el MVP.

### D10. Amigos
Definir si solicitudes y lista de amigos estarán en el MVP o si inicialmente bastarán los códigos de sala.

### D11. Edad y seguridad
Definir edad mínima, normas comunitarias y tratamiento de usuarios menores. Requiere revisión legal y de privacidad antes del lanzamiento.

### D12. Hosting y servicios
Elegir proveedor de hosting, base de datos administrada, dominio, correo transaccional y proveedor OAuth.

**Estado (2026-12-08): parcial.** Correo transaccional: **Resend** (elegido; sin `RESEND_API_KEY` en dev los correos salen por consola con el link completo). Hosting: **local primero, publicar después** (cuando I4+I5 estén andando). Quedan sin elegir: dominio, BD administrada y OAuth (Google).

### D13. Umbral competitivo futuro
Definir con datos de beta qué concurrencia y volumen de partidas justifican habilitar ELO, matchmaking y rankings.

## Criterio

Una decisión pendiente no debe convertirse silenciosamente en un requisito. Registrar la respuesta, fecha y efecto sobre alcance, UX y arquitectura.


### D14. Feedback y versionado de reglamentos
Definir el proceso de moderación/revisión de reportes, responsables, estados y criterios para aprobar una nueva versión. El feedback no debe cambiar reglas automáticamente.
