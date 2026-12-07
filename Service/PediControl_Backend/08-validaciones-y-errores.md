# 08. Validaciones y errores

## Validación por capas
1. DTO: campos obligatorios, longitud, formato y rangos.
2. Service: reglas de negocio, propiedad, permisos y consistencia.
3. Base de datos: claves, relaciones y restricciones de unicidad.
No confiar únicamente en validaciones del navegador.

## Validaciones comunes
- Correo: normalizar espacios y mayúsculas antes de comparar.
- Fechas: rechazar fechas imposibles y validar coherencia temporal.
- Menor: validar fecha de nacimiento y campos requeridos según formulario aprobado.
- Cita: inicio anterior a fin, disponibilidad vigente y ausencia de conflicto.
- Medición: valor positivo, unidad permitida y fecha válida.
- Archivos: MIME real, extensión, tamaño máximo y nombre seguro.

## Códigos HTTP
| Código | Uso |
|---|---|
| 400 | Solicitud mal formada o validación de formato |
| 401 | No autenticado |
| 403 | Sin permisos |
| 404 | Recurso no encontrado o no visible para el actor |
| 409 | Conflicto de estado, duplicidad o espacio ocupado |
| 422 | Regla funcional no satisfecha, si el estándar del proyecto lo adopta |
| 429 | Demasiadas solicitudes |
| 500 | Error inesperado |

## Códigos funcionales sugeridos
`VALIDATION_ERROR`, `ACCOUNT_INACTIVE`, `MINOR_ACCESS_DENIED`, `APPOINTMENT_SLOT_UNAVAILABLE`, `INVALID_STATUS_TRANSITION`, `DUPLICATE_EMAIL`, `RESOURCE_NOT_FOUND`.

## Mensajes
- Claros y accionables.
- No exponer nombres de tablas, SQL, rutas internas, stack traces ni datos clínicos.
- Los errores de campo deben identificar el campo y explicar cómo corregirlo.
