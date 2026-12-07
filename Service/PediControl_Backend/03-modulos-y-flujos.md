# 03. Módulos y flujos

## 1. Autenticación y cuentas
**Actores:** Tutor, Pediatra, Administrador.
1. Usuario inicia sesión.
2. El servidor valida credenciales/token y estado.
3. Se devuelve identidad, rol y datos mínimos de sesión.
4. El cliente dirige al espacio correspondiente.
**Errores:** credenciales inválidas, cuenta pendiente/suspendida, token vencido.

## 2. Gestión de tutores y menores
**Actor principal:** Tutor.
1. Tutor consulta sus menores.
2. Registra un menor mediante formulario.
3. El servidor valida campos y crea relación con el tutor autenticado.
4. Tutor consulta y actualiza información permitida.
**Restricción:** no aceptar que el cliente asigne el menor a otro tutor. Ver RN-003, RN-004 y RN-011.

## 3. Expediente
**Actores:** Tutor (consulta limitada), Pediatra (consulta/registro clínico autorizado).
1. Se verifica relación tutor-menor o autorización clínica del pediatra.
2. Se consultan secciones autorizadas.
3. Cambios clínicos registran autor, fecha y contexto.
**No incluir:** acceso transversal por conocer un identificador.

## 4. Citas y agenda
**Actores:** Tutor, Pediatra, Administrador.
1. Tutor selecciona menor y motivo/tipo de cita.
2. API consulta disponibilidad vigente.
3. Motor de asignación propone un espacio según reglas configuradas.
4. API reserva de forma atómica y devuelve confirmación.
5. Se notifica el resultado.
6. Tutor puede consultar, cancelar o solicitar reprogramación según política.
**Concurrencia:** validar disponibilidad dentro de transacción y proteger la unicidad del espacio activo.

## 5. Consulta clínica
**Actor:** Pediatra.
1. Pediatra abre agenda y selecciona cita autorizada.
2. Consulta expediente permitido.
3. Registra motivo, valoración, diagnóstico/impresión, indicaciones y seguimiento según formularios aprobados.
4. Guarda consulta y actualiza estado de cita de forma consistente.
5. Se registra auditoría.
Los campos clínicos definitivos deben alinearse con las pantallas y requisitos profesionales de la clínica.

## 6. Crecimiento
Registrar mediciones con fecha, unidad y autor. Validar valores positivos y rangos razonables como advertencias configurables; no modificar ni interpretar mediciones de forma silenciosa. Cualquier cálculo o gráfica debe indicar unidades y fecha.

## 7. Vacunación
Registrar vacuna, dosis, fecha, lote y próxima fecha cuando aplique. Mantener historial; distinguir vacuna aplicada de recordatorio pendiente. El calendario oficial y catálogos deben confirmarse con la clínica.

## 8. Administración
Administrador gestiona usuarios, agenda, catálogos y parámetros operativos. Toda acción sensible debe estar autorizada y auditada. La administración no implica acceso automático a notas clínicas.

## 9. Notificaciones
Eventos candidatos: cita creada, cambio, cancelación y recordatorio. Enviar mensajes mínimos, sin diagnóstico ni detalles clínicos. La API es la fuente de verdad.
