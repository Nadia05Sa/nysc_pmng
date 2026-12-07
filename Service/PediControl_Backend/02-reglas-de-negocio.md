# 02. Reglas de negocio — fuente única

Este documento es la fuente autoritativa de reglas. Frontend y Backend deben referenciar estos identificadores; no crear versiones contradictorias.

## Organización y roles
- **RN-001. Clínica única:** la instalación inicial opera para una sola clínica; no implementar aislamiento multi-clínica en el MVP.
- **RN-002. Roles:** existen Tutor, Pediatra y Administrador. Los permisos se aplican en servidor.
- **RN-003. Tutor responsable:** cada menor tiene un único tutor responsable registrado.
- **RN-004. Varios menores:** un tutor puede tener más de un menor asociado.
- **RN-005. Varios pediatras:** la clínica puede contar con varios pediatras.
- **RN-006. Acceso mínimo:** cada usuario solo accede a los datos necesarios para su función.

## Cuentas y acceso
- **RN-007. Cuenta individual:** cada persona utiliza su propia cuenta; no compartir credenciales.
- **RN-008. Estado de cuenta:** una cuenta puede estar pendiente, activa, suspendida o desactivada.
- **RN-009. Baja lógica:** cuando sea necesario conservar trazabilidad, desactivar en lugar de borrar físicamente.
- **RN-010. Autorización:** además del rol, comprobar la relación del tutor con el menor y la asignación del pediatra al contexto clínico.

## Menores y expediente
- **RN-011. Asociación:** un menor pertenece a un tutor responsable.
- **RN-012. Expediente:** la información clínica se consulta y modifica solo por usuarios autorizados.
- **RN-013. Trazabilidad clínica:** las modificaciones relevantes del expediente deben registrar autor y fecha.
- **RN-014. Datos sensibles:** no incluir información clínica en logs, URLs ni mensajes de error.

## Citas y agenda
- **RN-015. Reserva automática:** el sistema propone/asigna automáticamente un espacio disponible conforme a la configuración de agenda.
- **RN-016. Disponibilidad real:** no confirmar una cita si el espacio ya fue ocupado o dejó de estar disponible.
- **RN-017. Sin doble reserva:** impedir que dos citas activas ocupen el mismo espacio de un pediatra.
- **RN-018. Estados de cita:** utilizar estados definidos en `05-estados.md`; las transiciones se validan en servidor.
- **RN-019. Cancelación y reprogramación:** aplicar anticipación y políticas configuradas por la clínica; mientras no se definan, mantenerlas como configuración pendiente, no inventar un plazo.
- **RN-020. Asignación:** la asignación automática debe considerar disponibilidad y reglas de agenda; el algoritmo concreto debe ser configurable y documentado.

## Atención clínica
- **RN-021. Consulta:** solo un pediatra autorizado puede registrar una atención clínica.
- **RN-022. Integridad:** guardar una consulta y sus datos asociados de forma transaccional.
- **RN-023. Historial:** no sobrescribir silenciosamente registros clínicos; las correcciones deben conservar trazabilidad.

## Administración y comunicación
- **RN-024. Administración:** el Administrador gestiona configuración operativa y cuentas conforme a permisos; no obtiene acceso clínico ilimitado por defecto.
- **RN-025. Notificaciones:** son informativas; nunca sustituyen la consulta del estado real en la API.

## Cómo aplicar una regla
En servicios usar nombres claros y pruebas que incluyan el identificador de regla en el nombre o descripción. Si una pantalla o endpoint parece contradecir una regla, detener el cambio y resolver la discrepancia antes de programar.
