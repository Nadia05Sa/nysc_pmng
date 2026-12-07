# 08. Guía de trabajo para IA

## Objetivo
Permitir que una IA trabaje en PediControl leyendo solo el contexto necesario, sin volver a analizar todos los documentos en cada tarea.

## Reglas obligatorias
1. Antes de modificar código, identificar archivos y flujo afectados.
2. Leer este README y únicamente los documentos pertinentes.
3. Para reglas de negocio, consultar siempre `PediControl_Backend/02-reglas-de-negocio.md`.
4. No inventar campos, endpoints, permisos ni estados.
5. Revisar el código existente antes de crear archivos.
6. Mantener nombres, arquitectura y convenciones del repositorio.
7. Hacer cambios pequeños y relacionados con la tarea.
8. No modificar Backend y Frontend por iniciativa propia si la tarea solo afecta uno.
9. Añadir o actualizar pruebas.
10. Informar archivos modificados, comportamiento y pruebas ejecutadas.

## Mapa rápido de lectura
| Tarea | Documentos |
|---|---|
| Nueva pantalla | `02-pantallas-y-flujos.md`, `06-rutas-y-permisos-ui.md` |
| Formulario | `03-formularios-y-estados-ui.md`, `05-componentes-reutilizables.md` |
| API | `04-integracion-api.md` y Backend `07-api-rest.md` |
| Permisos | `06-rutas-y-permisos-ui.md` y Backend `06-seguridad-y-permisos.md` |
| Regla funcional | Backend `02-reglas-de-negocio.md` |
| Pruebas | `07-pruebas.md` |

## Plantilla de solicitud
```text
Analiza primero el código existente y los documentos indicados.
Objetivo:
[describir el cambio]

Lee únicamente:
- [documento frontend relevante]
- [documento backend relevante, si aplica]

Restricciones:
- No inventes reglas, campos ni endpoints.
- Conserva la arquitectura y los nombres existentes.
- No hagas refactors ajenos al objetivo.
- Implementa pruebas para el cambio.

Antes de editar, resume brevemente el plan y los archivos que modificarás.
Al terminar, informa cambios, pruebas ejecutadas y pendientes.
```

## Si falta información
Detenerse y señalar la decisión pendiente. No completar huecos con suposiciones silenciosas. Proponer alternativas solo si el usuario lo solicita.
