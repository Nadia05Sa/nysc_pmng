# 09. Notificaciones y auditoría

## Notificaciones
Eventos iniciales:
- Cita confirmada.
- Cita cancelada o reprogramada.
- Recordatorio de cita.
- Aviso administrativo relevante.

Cada notificación debe incluir destinatario, tipo, fecha, estado de entrega y referencia al recurso. Mantener el contenido mínimo: no enviar diagnósticos, resultados ni notas clínicas en push, correo o SMS.

## Procesamiento
- Persistir el evento/notificación antes de intentar el envío.
- Reintentar fallos transitorios con límite.
- Evitar duplicados mediante identificador idempotente.
- No revertir una cita por fallo del proveedor de notificaciones.
- Registrar estado `PENDIENTE`, `ENVIADA`, `FALLIDA` o `LEIDA`.

## Auditoría
Registrar al menos:
- actor;
- acción;
- tipo e identificador del recurso;
- fecha/hora;
- resultado;
- origen técnico mínimo necesario.

Auditar cambios de permisos, estados de cuenta, citas, expediente y datos clínicos. Definir qué lecturas clínicas deben auditarse según política y normativa aplicable.

## Privacidad
No guardar contraseñas, tokens, contenido clínico completo ni secretos en logs. Definir retención, acceso y eliminación de auditoría con responsables de la clínica.
