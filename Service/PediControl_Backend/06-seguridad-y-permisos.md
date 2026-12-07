# 06. Seguridad y permisos

## Matriz resumida
| Recurso/acción | Tutor | Pediatra | Administrador |
|---|---|---|---|
| Ver/editar perfil propio | Sí | Sí | Sí |
| Gestionar menores propios | Sí | No | Según soporte operativo |
| Ver expediente | Vista autorizada | Sí, con autorización clínica | No por defecto |
| Crear consulta clínica | No | Sí | No |
| Ver agenda propia | No | Sí | Sí, operativa |
| Solicitar/gestionar cita propia | Sí | Según rol | Sí, operativa |
| Administrar cuentas | No | No | Sí |
| Configurar agenda/catálogos | No | Según permiso | Sí |
| Ver auditoría operativa | No | Limitada | Sí, según política |

Esta matriz es base; cada endpoint debe comprobar rol y alcance del recurso.

## Controles obligatorios
- Autenticación segura mediante mecanismo definido por el proyecto (por ejemplo JWT/OAuth2).
- Hash de contraseñas con algoritmo robusto si la aplicación administra contraseñas.
- Autorización del lado servidor en cada endpoint.
- Verificar propiedad tutor-menor y asignación/contexto pediatra-cita.
- Validar entradas y limitar tamaño/formato de archivos.
- HTTPS en entornos desplegados.
- CORS limitado a orígenes autorizados.
- Rate limiting para login y operaciones sensibles.
- Secretos fuera de Git; configuración por variables de entorno.
- No registrar tokens, contraseñas ni notas clínicas.
- Auditoría de lecturas/escrituras sensibles conforme a política.

## Respuestas de seguridad
Usar `401` para no autenticado y `403` para autenticado sin permiso. Evitar revelar si un recurso privado existe cuando eso permita enumeración.
