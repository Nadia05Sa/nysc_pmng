# 11. Decisiones pendientes

No inventar respuestas. Registrar responsable, fecha y decisión al resolver cada punto.

| Tema | Decisión requerida | Impacto |
|---|---|---|
| Base de datos | Confirmar motor y versión | Esquema, índices y restricciones |
| Autenticación | JWT, proveedor externo o ambos | Seguridad y sesiones |
| Verificación de cuentas | Flujo para tutor y pediatra | Alta y acceso |
| Campos de menor | Definir datos obligatorios | Formularios y modelo |
| Expediente | Secciones y visibilidad del tutor | Privacidad y API |
| Agenda | Duración de citas, horarios, descansos y bloqueos | Reserva automática |
| Algoritmo de asignación | Criterios de selección de pediatra/horario | Motor de citas |
| Cancelación | Anticipación y excepciones | Estados y permisos |
| Reprogramación | Política y límites | Agenda |
| Zona horaria | Zona oficial de la clínica | Fechas |
| Consultas | Campos clínicos y plantillas | Modelo y UX |
| Crecimiento | Unidades, curvas y referencias aprobadas | Cálculos y visualización |
| Vacunación | Catálogo y calendario oficial aplicable | Catálogos |
| Notificaciones | Canales, proveedor y horarios | Infraestructura |
| Archivos | Tipos, tamaño, almacenamiento y retención | Seguridad |
| Auditoría | Retención y acceso | Cumplimiento |
| Privacidad | Avisos, consentimiento y derechos ARCO aplicables | Operación y cumplimiento |

## Regla de trabajo
Una decisión pendiente no debe convertirse en una regla implícita en código. Usar configuración provisional solo si el equipo la aprueba y documenta.
