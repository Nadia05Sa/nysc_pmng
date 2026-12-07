# 10. Estrategia de pruebas Backend

## Niveles
- Unitarias: servicios, validaciones y transiciones.
- Integración: repositories, transacciones y seguridad.
- API: contratos HTTP, códigos y DTOs.
- Seguridad: intentos de acceso cruzado entre tutores y pediatras.
- Concurrencia: dos solicitudes intentando reservar el mismo espacio.
- Regresión: flujos completos de tutor, pediatra y administrador.

## Casos mínimos
| ID | Caso | Resultado esperado |
|---|---|---|
| BE-01 | Tutor registra menor | Se asocia al tutor autenticado |
| BE-02 | Tutor intenta consultar menor ajeno | Acceso denegado |
| BE-03 | Tutor registra segundo menor | Se permite |
| BE-04 | Reserva con espacio libre | Cita confirmada |
| BE-05 | Dos reservas simultáneas mismo espacio | Solo una se confirma |
| BE-06 | Pediatra registra consulta autorizada | Consulta guardada y auditada |
| BE-07 | Usuario sin rol intenta administrar | 403 |
| BE-08 | Cuenta suspendida inicia sesión | Acceso rechazado |
| BE-09 | Notificación falla | Cita conserva su estado |
| BE-10 | Transición de cita inválida | 409 y sin modificación |

## Criterios de aceptación
- Cada regla RN aplicable cuenta con prueba.
- Ningún test depende de datos personales reales.
- Las pruebas de integración usan base aislada.
- No se registran secretos en resultados.
- Documentar comandos para ejecutar pruebas en el README del repositorio.
