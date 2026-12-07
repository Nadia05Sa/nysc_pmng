# 04. Modelos y relaciones

Modelo conceptual propuesto; ajustar nombres y cardinalidades al esquema real.

## Entidades
| Entidad | Datos principales | Relaciones |
|---|---|---|
| Usuario | id, nombre, correo, credencial, rol, estado, timestamps | puede representar Tutor, Pediatra o Administrador |
| Menor | id, datos de identificación, fechaNacimiento, estado | pertenece a un Tutor |
| Expediente | id, menorId, fechaCreacion | asociado a un Menor |
| Cita | id, menorId, pediatraId, inicio, fin, estado, motivo | pertenece a Menor y Pediatra |
| Disponibilidad | id, pediatraId, día/intervalo, vigencia | pertenece a Pediatra |
| Consulta | id, citaId, pediatraId, fecha, notas clínicas | asociada a Cita |
| Medicion | id, menorId, tipo, valor, unidad, fecha, autorId | pertenece a Menor |
| Vacunacion | id, menorId, vacuna, dosis, fecha, lote, próximaFecha | pertenece a Menor |
| Notificacion | id, usuarioId, tipo, mensaje breve, estado, fecha | pertenece a Usuario |
| Auditoria | id, actorId, acción, recurso, fecha, resultado | identifica actividad relevante |

## Relaciones y restricciones
- Tutor 1 — N Menores.
- Menor 1 — 1 Tutor responsable activo.
- Menor 1 — 1 Expediente (si se adopta expediente único).
- Pediatra 1 — N Citas.
- Menor 1 — N Citas, Consultas, Mediciones y Vacunaciones.
- Cita 0..1 — 1 Consulta, según política de atención.
- Usuario 1 — N Notificaciones.
- Usuario 1 — N eventos de Auditoría.

## Recomendaciones de persistencia
- Claves primarias UUID o estrategia consistente del proyecto.
- Índices por correo normalizado, tutorId, menorId, pediatraId, fecha y estado.
- Restricción de unicidad para evitar solapamiento de citas activas; la solución depende del motor de base de datos.
- Usar `createdAt`, `updatedAt`, `createdBy` donde aplique.
- Definir política de retención y protección de datos antes de producción.

## Privacidad
Separar datos de contacto de notas clínicas cuando sea conveniente. Evitar devolver entidades completas desde endpoints.
