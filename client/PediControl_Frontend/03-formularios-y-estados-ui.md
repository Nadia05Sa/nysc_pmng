# 03. Formularios y estados UI

## Estructura de formulario
1. Título y explicación breve.
2. Campos agrupados por tema.
3. Etiquetas persistentes; placeholder solo como ejemplo.
4. Ayuda y validación junto al campo.
5. Acciones primarias/secundarias.
6. Estado de envío y confirmación.

## Reglas
- Validar en cliente para ayudar, pero respetar siempre la respuesta del Backend.
- No borrar entradas ante un error de servidor.
- Deshabilitar el botón durante envío para evitar doble envío.
- Mostrar errores de campo y errores generales.
- Evitar formularios extensos en una sola columna; agrupar secciones.
- Confirmar antes de abandonar formularios con cambios sin guardar.

## Estados visuales obligatorios
| Estado | Presentación |
|---|---|
| Loading | Indicador y texto contextual; evitar pantalla vacía |
| Empty | Explicar que no hay registros y ofrecer acción permitida |
| Error | Mensaje comprensible y reintento si procede |
| Success | Confirmación y siguiente paso |
| Disabled | Explicar por qué no se puede actuar cuando no sea obvio |
| Unauthorized | Redirigir o mostrar acceso denegado |
| Offline | Informar que no se pudo sincronizar; no simular guardado |

## Formularios iniciales
- Login: correo/usuario y contraseña según proveedor elegido.
- Menor: campos definidos por clínica; no inventar obligatorios.
- Cita: menor, tipo/motivo y datos necesarios para asignación.
- Consulta: campos clínicos aprobados por pediatra/clinica.
- Medición: tipo, valor, unidad y fecha.
- Vacunación: vacuna, dosis, fecha y campos del catálogo.
- Administración: datos de cuenta, rol y estado con confirmación.

## Accesibilidad
Asociar `label` e input, usar mensajes anunciables, navegación por teclado, foco visible y contraste suficiente. No comunicar estado solo mediante color.
