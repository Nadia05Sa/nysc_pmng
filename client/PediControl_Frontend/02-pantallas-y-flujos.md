# 02. Pantallas y flujos

Este inventario describe alcance funcional; adaptar nombres y campos a los diseños aprobados.

## Comunes
- Inicio de sesión.
- Recuperar acceso (si el mecanismo de autenticación lo contempla).
- Perfil y preferencias.
- Centro de notificaciones.
- Página de acceso denegado y recurso no disponible.

## Tutor
| Pantalla | Contenido/acciones |
|---|---|
| Inicio | Resumen de próximos eventos, accesos a menores y citas |
| Mis menores | Listado, alta y selección de menor |
| Registrar menor | Formulario de datos requeridos |
| Detalle del menor | Datos generales y accesos permitidos |
| Expediente | Información que la clínica autorice mostrar al tutor |
| Citas | Próximas y anteriores |
| Nueva cita | Seleccionar menor, motivo/tipo y solicitar asignación automática |
| Detalle de cita | Fecha, hora, pediatra, estado y acciones permitidas |
| Perfil | Datos propios y cierre de sesión |

**Flujo de cita:** elegir menor → completar motivo/tipo → revisar disponibilidad/propuesta → confirmar solicitud → mostrar resultado de API → ver cita en listado. Si el horario deja de estar disponible, informar y permitir reintentar.

## Pediatra
| Pantalla | Contenido/acciones |
|---|---|
| Inicio/agenda | Citas del día y filtros |
| Detalle de cita | Datos mínimos necesarios y estado |
| Pacientes | Pacientes con acceso autorizado |
| Expediente | Historial permitido |
| Registrar consulta | Formulario clínico aprobado |
| Crecimiento | Mediciones y evolución |
| Vacunación | Historial y registro |
| Perfil | Datos propios |

**Flujo de atención:** agenda → cita → verificar paciente → consultar expediente → registrar consulta → revisar → guardar → mostrar confirmación.

## Administrador
| Pantalla | Contenido/acciones |
|---|---|
| Panel | Resumen operativo |
| Usuarios | Buscar, filtrar, activar/suspender conforme a permiso |
| Pediatras | Datos y disponibilidad |
| Agenda | Horarios, bloqueos y configuración |
| Catálogos | Tipos de cita y catálogos aprobados |
| Auditoría | Eventos operativos autorizados |
| Configuración | Parámetros generales |

## Reglas UX transversales
- Confirmar antes de acciones destructivas o sensibles.
- No mostrar botones que el usuario no puede usar.
- No ocultar errores de API.
- No asumir que un clic confirma una reserva; esperar respuesta.
- Mantener filtros al volver a una lista cuando sea viable.
