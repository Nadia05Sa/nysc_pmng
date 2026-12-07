# 07. API REST propuesta

Base: `/api/v1`. Los nombres son orientativos; validar con el frontend y el código real antes de fijarlos.

## Convenciones
- JSON UTF-8.
- DTOs de request/response.
- Fechas ISO-8601 con zona u offset.
- Listados paginados: `page`, `size`, `sort`.
- `PATCH` para cambios parciales; `PUT` para reemplazo completo cuando corresponda.
- No aceptar del cliente el ID del usuario autenticado como autoridad.

## Endpoints propuestos
| Método | Ruta | Uso | Rol |
|---|---|---|---|
| POST | `/auth/login` | Iniciar sesión | Público |
| POST | `/auth/refresh` | Renovar sesión | Autenticado |
| GET | `/users/me` | Perfil propio | Todos |
| PATCH | `/users/me` | Actualizar perfil propio | Todos |
| GET | `/tutor/minors` | Listar menores asociados | Tutor |
| POST | `/tutor/minors` | Registrar menor | Tutor |
| GET | `/minors/{id}` | Consultar menor autorizado | Tutor/Pediatra |
| PATCH | `/minors/{id}` | Actualizar datos permitidos | Tutor autorizado |
| GET | `/minors/{id}/record` | Consultar expediente autorizado | Tutor/Pediatra |
| GET | `/appointments/availability` | Consultar espacios | Según política |
| POST | `/appointments` | Solicitar reserva automática | Tutor |
| GET | `/appointments` | Consultar citas propias/agenda | Según rol |
| GET | `/appointments/{id}` | Detalle autorizado | Según rol |
| PATCH | `/appointments/{id}/cancel` | Cancelar cita | Según política |
| PATCH | `/appointments/{id}/reschedule` | Reprogramar | Según política |
| POST | `/consultations` | Registrar consulta | Pediatra |
| GET | `/minors/{id}/growth` | Historial de crecimiento | Autorizado |
| POST | `/minors/{id}/growth` | Registrar medición | Pediatra |
| GET | `/minors/{id}/vaccinations` | Historial de vacunas | Autorizado |
| POST | `/minors/{id}/vaccinations` | Registrar vacunación | Pediatra |
| GET | `/admin/users` | Gestionar usuarios | Administrador |
| PATCH | `/admin/users/{id}/status` | Cambiar estado | Administrador |
| GET/POST/PATCH | `/admin/schedules` | Configurar agenda | Administrador |

## Respuesta de éxito
Devolver el recurso representado mediante DTO. Para creación usar `201 Created` y, cuando proceda, encabezado `Location`.

## Respuesta de error
Formato uniforme recomendado:
```json
{
  "timestamp": "2026-01-01T12:00:00Z",
  "status": 409,
  "code": "APPOINTMENT_SLOT_UNAVAILABLE",
  "message": "El horario seleccionado ya no está disponible.",
  "details": []
}
```
No incluir stack trace ni datos sensibles.
