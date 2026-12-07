# 06. Rutas y permisos UI

## Rutas sugeridas
```text
/login
/tutor
/tutor/menores
/tutor/menores/nuevo
/tutor/menores/:minorId
/tutor/citas
/tutor/citas/nueva
/tutor/citas/:appointmentId
/pediatra
/pediatra/agenda
/pediatra/citas/:appointmentId
/pediatra/pacientes
/pediatra/pacientes/:minorId
/pediatra/consultas/nueva
/admin
/admin/usuarios
/admin/pediatras
/admin/agenda
/admin/catalogos
/admin/auditoria
```

## Protección
- `PublicRoute`: páginas públicas como login.
- `RequireAuth`: exige sesión válida.
- `RequireRole`: limita acceso por rol.
- Al cargar sesión, mostrar estado de verificación para evitar parpadeo de rutas.
- Si no está autenticado, redirigir a login.
- Si está autenticado sin rol permitido, mostrar acceso denegado o redirigir a su inicio.

## Importante
La protección de rutas es solo UX. El Backend debe validar autorización en cada endpoint y relación con el recurso. Nunca confiar en que ocultar un enlace protege datos.

## Navegación
Mantener un menú por rol. Los enlaces deben ser consistentes con rutas reales. Al cerrar sesión, limpiar estado de sesión y datos sensibles en memoria.
