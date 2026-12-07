# PediControl — Documentación general

Este paquete separa la documentación por responsabilidad:
- `PediControl_Backend/`: API, seguridad, reglas, datos y pruebas.
- `PediControl_Frontend/`: pantallas, navegación, formularios, componentes e integración.

## Decisiones confirmadas
- Una clínica.
- Un tutor responsable por menor.
- Un tutor puede registrar varios menores.
- Varios pediatras.
- Reserva automática de citas.
- Roles: Tutor, Pediatra y Administrador.
- Frontend React + TypeScript; Backend Java + Spring Boot.

## Fuente única de reglas
Las reglas de negocio se mantienen únicamente en `PediControl_Backend/02-reglas-de-negocio.md`. El frontend debe referenciar los códigos RN y presentar la experiencia correspondiente, sin redefinirlas.

## Cómo usar con IA
1. Indicar la tarea concreta.
2. Leer el README de la carpeta correspondiente.
3. Consultar solo los documentos señalados en su mapa rápido.
4. Leer la regla de negocio autoritativa si el comportamiento funcional cambia.
5. Inspeccionar el repositorio real antes de editar.
6. No inventar decisiones pendientes ni afirmar que una función existe si no se verificó en código.

## Estado de la documentación
Es una especificación base y propuesta de implementación. Los endpoints, modelos, nombres de estados y pantallas deben cotejarse con el código, prototipos aprobados y decisiones de la clínica antes de producción.

## Aviso
PediControl trata datos personales y potencialmente datos de salud de menores. Antes de producción se requiere revisión legal, de privacidad, seguridad y validación clínica por responsables competentes.
