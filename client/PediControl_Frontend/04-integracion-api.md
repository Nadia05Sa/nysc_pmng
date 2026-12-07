# 04. Integración con API

## Configuración
- Definir `VITE_API_BASE_URL` por entorno.
- No guardar secretos privados en variables `VITE_`; se exponen al navegador.
- Centralizar cliente HTTP en `services/apiClient.ts`.
- Añadir token mediante interceptor o mecanismo equivalente.
- Gestionar expiración de sesión de forma centralizada.

## Servicios sugeridos
```text
services/
├── apiClient.ts
├── authService.ts
├── userService.ts
├── minorService.ts
├── appointmentService.ts
├── consultationService.ts
├── growthService.ts
├── vaccinationService.ts
└── adminService.ts
```

## Contratos
Usar los endpoints propuestos en Backend `07-api-rest.md`; confirmar nombres finales con el backend real. Definir tipos TypeScript para request/response, sin duplicar entidades JPA.

## Manejo de respuestas
- `400`: mostrar errores de campos.
- `401`: cerrar/renovar sesión según estrategia y redirigir.
- `403`: pantalla o mensaje de permisos.
- `404`: recurso no disponible.
- `409`: conflicto; actualizar datos y ofrecer reintento.
- `429`: informar espera.
- `5xx`: mensaje general y opción de reintentar.

## Reserva automática
La UI envía la solicitud una sola vez y espera la respuesta. No calcular ni bloquear localmente una cita como confirmada. Si hay conflicto, actualizar disponibilidad y permitir nueva solicitud.

## Buenas prácticas
- Cancelar peticiones obsoletas cuando cambia la pantalla.
- Evitar solicitudes duplicadas.
- Paginar listados grandes.
- No guardar datos clínicos sensibles en localStorage sin decisión de seguridad explícita.
- No incluir información médica en logs del navegador.
