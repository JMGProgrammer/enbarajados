# 03 — Experiencia de usuario y flujos UX

## Prioridad de plataforma

PC y navegador de escritorio primero. La interfaz debe ser responsive desde el inicio, pero la optimización móvil completa se realizará después.

## Navegación

1. Inicio.
2. Juegos.
3. Comunidad.
4. Tienda.
5. Perfil.

Rankings se incorporará a la navegación cuando se habilite el sistema competitivo.

## Inicio

Puede incluir:
- Saludo y resumen del perfil.
- Acción principal «Jugar ahora».
- Acceso a Truco y Conga.
- Amigos conectados o invitaciones, si se habilitan.
- Mesas privadas activas.
- Desafíos y progreso de XP.
- Saldo de Fichas.
- Actividad reciente.

## Registro y onboarding

Métodos confirmados:
- Email y contraseña.
- Google.

Flujo propuesto:
1. Elegir método de registro.
2. Crear cuenta o autenticar con Google.
3. Elegir nombre de usuario.
4. Elegir avatar inicial.
5. Seleccionar departamento en el mapa interactivo de Uruguay.
6. Confirmar la elección.
7. Completar onboarding breve.
8. Llegar al inicio y comenzar una partida.

**Pendiente:** decidir si se exige verificar el correo antes de jugar y definir política de nombres de usuario.

## Selector interactivo de departamento

Requisito destacado.

- Mapa de Uruguay dividido en sus 19 departamentos.
- Cada departamento es una región seleccionable.
- Hover: resaltar y mostrar el nombre.
- Click: seleccionar y mostrar confirmación.
- Botón para confirmar la elección.
- Alternativa de búsqueda/lista accesible.
- Soporte de teclado y lector de pantalla.
- En pantallas táctiles, selección por toque.
- Usar límites geográficos correctos y datos con licencia compatible.

Departamentos: Artigas, Canelones, Cerro Largo, Colonia, Durazno, Flores, Florida, Lavalleja, Maldonado, Montevideo, Paysandú, Río Negro, Rivera, Rocha, Salto, San José, Soriano, Tacuarembó y Treinta y Tres.

### Cambio de departamento

El usuario podrá cambiar su departamento una vez cada 30 días. El backend debe registrar la fecha del último cambio y aplicar la restricción de forma autoritativa.

El cambio no debe alterar resultados históricos. Cuando existan rankings departamentales, se deberá definir cómo se atribuyen las partidas anteriores y las de la temporada en curso.

## Descubrimiento y creación de partidas

### Partida casual
1. Elegir juego.
2. Elegir modalidad disponible.
3. Buscar una mesa o entrar a una sala casual.
4. Confirmar participantes.
5. Comenzar.

### Mesa privada
1. Elegir juego.
2. Seleccionar variante y configuración permitida.
3. Crear mesa.
4. Generar código o enlace.
5. Compartir con amigos.
6. Esperar participantes.
7. Iniciar cuando se cumplan las condiciones.

## Sala de juego

Elementos:
- Mesa y cartas.
- Avatares y nombres.
- Indicador de turno.
- Marcador y estado de ronda.
- Historial de acciones relevantes.
- Reacciones rápidas predefinidas.
- Controles de sonido y animaciones.
- Estado de conexión.
- Acciones permitidas según turno y reglas.

### Comunicación inicial

Solo reacciones rápidas. No habrá chat de texto ni mensajes privados en el lanzamiento.

Las reacciones deben ser limitadas, moderables y no bloquear la interacción principal. Se podrán silenciar o desactivar.

## Perfil

- Nombre de usuario y avatar.
- Departamento.
- Nivel y XP.
- Fichas.
- Estadísticas por juego.
- Historial de partidas.
- Logros y cosméticos.
- Amigos, si se habilita el módulo social.

## Accesibilidad

- Navegación por teclado.
- Estados no comunicados únicamente por color.
- Contraste suficiente.
- Etiquetas accesibles.
- Alternativa textual al mapa.
- Escalado de texto.
- Animaciones reducidas.
