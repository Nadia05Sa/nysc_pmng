# PediControl — Backend

Documentación de referencia para la API REST de PediControl. Backend propuesto con Java y Spring Boot.

## Propósito
Centralizar autenticación, usuarios, menores/pacientes, expedientes, citas, consultas clínicas, crecimiento, vacunación, notificaciones y administración.

## Arquitectura sencilla
Mantener una estructura por capas, fácil de localizar y mantener:

```text
src/main/java/.../
├── config/
├── security/
├── controller/
├── dto/
│   ├── request/
│   └── response/
├── model/
├── repository/
├── service/
├── exception/
└── util/
```

- `controller`: recibe HTTP, valida formato y delega.
- `service`: reglas de negocio y coordinación.
- `repository`: acceso a datos.
- `model`: entidades persistentes.
- `dto`: contratos de entrada y salida.
- `security`: autenticación y autorización.
- `exception`: errores consistentes.

## Orden recomendado de lectura para IA
1. Este README.
2. `02-reglas-de-negocio.md` para cualquier cambio funcional.
3. El documento del módulo afectado en `03-modulos-y-flujos.md`.
4. `04-modelos-y-relaciones.md`, `06-seguridad-y-permisos.md` y `07-api-rest.md` cuando aplique.
5. `08-validaciones-y-errores.md` y `10-pruebas.md` para implementar y verificar.

No duplicar reglas de negocio en otros documentos: `02-reglas-de-negocio.md` es la fuente única.

## Alcance y decisiones confirmadas
- Producto para una sola clínica.
- Un tutor responsable registrado por menor.
- Un tutor puede registrar varios menores.
- Existen varios pediatras.
- Las citas se asignan automáticamente según disponibilidad y reglas de agenda.
- Roles: `TUTOR`, `PEDIATRA`, `ADMINISTRADOR`.

## Importante
Los endpoints y entidades descritos son una propuesta funcional. Antes de implementarlos, contrastarlos con el repositorio real, las pantallas aprobadas y las decisiones pendientes de `11-decisiones-pendientes.md`. No asumir que existe código por el hecho de que esté documentado aquí.
