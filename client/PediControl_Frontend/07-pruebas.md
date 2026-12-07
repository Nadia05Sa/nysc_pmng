# 07. Pruebas Frontend

## Tipos
- Unitarias: utilidades, validadores, hooks.
- Componentes: estados, eventos, accesibilidad.
- Integración: servicios y manejo de errores API.
- E2E: recorridos principales de cada rol.
- Responsive: móvil, tablet y escritorio.
- Accesibilidad: teclado, etiquetas, foco y contraste.

## Casos mínimos
| ID | Escenario | Resultado |
|---|---|---|
| FE-01 | Login correcto | Entra al espacio del rol |
| FE-02 | Sesión vencida | Solicita reautenticación |
| FE-03 | Tutor abre menor propio | Muestra detalle autorizado |
| FE-04 | Tutor intenta URL de otro rol | Bloquea navegación |
| FE-05 | Tutor solicita cita | Espera respuesta y muestra resultado real |
| FE-06 | API responde 409 en cita | Informa conflicto y permite actualizar |
| FE-07 | Pediatra guarda consulta | Muestra confirmación solo tras éxito |
| FE-08 | Administrador suspende cuenta | Solicita confirmación y actualiza estado |
| FE-09 | API no disponible | Muestra error y conserva formulario |
| FE-10 | Pantalla en móvil | Contenido y acciones utilizables |

## Criterios
- No mostrar datos de otro usuario.
- No simular éxito.
- Probar estados loading, empty, error y success.
- Mantener pruebas de componentes compartidos.
- Usar datos ficticios, nunca expedientes reales.
