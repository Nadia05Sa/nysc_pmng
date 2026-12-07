# 01. Arquitectura del Backend

## Objetivo
Construir una API REST modular con Spring Boot, manteniendo separación clara entre HTTP, reglas de negocio y persistencia.

## Capas
| Capa | Responsabilidad | No debe hacer |
|---|---|---|
| Controller | Recibir solicitudes, aplicar validación de DTO y devolver HTTP | Consultas complejas o reglas de negocio |
| Service | Aplicar reglas, coordinar operaciones y transacciones | Construir respuestas HTTP |
| Repository | Consultar y persistir información | Decidir permisos funcionales |
| Model | Representar entidades y relaciones | Exponer directamente datos sensibles |
| DTO | Definir contratos de entrada/salida | Ser entidad JPA |
| Security | Identidad, roles y protección de rutas | Sustituir validaciones de propiedad |
| Exception | Traducir errores a respuestas uniformes | Ocultar errores de programación |

## Organización sugerida
Agrupar inicialmente por capas, no crear microservicios. Si el proyecto crece, se pueden agrupar paquetes por módulo sin cambiar responsabilidades.

## Flujo de una petición
1. Cliente envía HTTP con token.
2. Spring Security valida identidad y rol.
3. Controller valida formato y delega.
4. Service comprueba reglas, pertenencia y disponibilidad.
5. Repository lee/escribe dentro de una transacción cuando corresponda.
6. Controller devuelve DTO y código HTTP apropiado.

## Principios
- API REST versionable bajo `/api/v1`.
- DTOs para evitar exponer entidades.
- Transacciones en operaciones compuestas.
- Fechas almacenadas en UTC y presentadas según zona configurada de la clínica.
- Paginación para listados.
- No confiar en `userId`, `tutorId` o `pediatraId` enviados por el cliente sin comprobar identidad y permisos.
- Configuración y secretos fuera del repositorio.
