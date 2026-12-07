# 05. Estados y transiciones

Los nombres son propuesta de contrato; mantener consistencia en API y frontend.

## Cuenta
`PENDIENTE`, `ACTIVA`, `SUSPENDIDA`, `DESACTIVADA`.
- Pendiente → Activa: validación/autorización definida por la clínica.
- Activa → Suspendida: acción administrativa autorizada.
- Suspendida → Activa: reactivación autorizada.
- Activa/Suspendida → Desactivada: baja lógica.

## Cita
`SOLICITADA`, `CONFIRMADA`, `EN_ATENCION`, `COMPLETADA`, `CANCELADA`, `NO_ASISTIO`.
- La reserva automática puede pasar directamente a `CONFIRMADA` si el espacio queda reservado.
- `CONFIRMADA` → `EN_ATENCION` → `COMPLETADA`.
- `SOLICITADA` o `CONFIRMADA` → `CANCELADA`, conforme a política.
- `CONFIRMADA` → `NO_ASISTIO`, por acción autorizada.
- No reactivar estados terminales sin una operación explícita y auditada.

## Notificación
`PENDIENTE`, `ENVIADA`, `FALLIDA`, `LEIDA`.
El fallo de notificación no revierte una cita confirmada.

## Vacunación
Separar registro aplicado y recordatorio: `APLICADA`, `PENDIENTE`, `VENCIDA` (si se usa cálculo de vencimiento). No confundir una dosis programada con una dosis aplicada.

## Reglas de transición
- Validar transición en Service, no solo en interfaz.
- Devolver error de conflicto si la transición no está permitida.
- Registrar actor, fecha y motivo cuando corresponda.
- Mantener historial de cambios importantes.
