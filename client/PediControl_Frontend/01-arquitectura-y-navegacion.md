# 01. Arquitectura y navegación

## Objetivo
Organizar la aplicación React + TypeScript de forma sencilla, con páginas por rol, componentes compartidos y servicios separados de la interfaz.

## Responsabilidades
- `pages/`: páginas completas.
- `components/`: piezas visuales reutilizables.
- `services/`: llamadas HTTP agrupadas por recurso.
- `routes/`: rutas protegidas y redirecciones.
- `context/`: sesión y estado global realmente compartido.
- `hooks/`: lógica reutilizable de interfaz.
- `types/`: tipos TypeScript de API y UI.
- `utils/`: funciones puras.
- `styles/`: tokens, estilos globales y temas.

## Navegación por rol
**Tutor:** Inicio, Mis menores, Expediente/seguimiento permitido, Citas, Perfil y notificaciones.

**Pediatra:** Inicio/agenda, Pacientes autorizados, Atención/consulta, Historial clínico, Perfil.

**Administrador:** Panel, Usuarios, Pediatras, Agenda, Catálogos, Configuración y auditoría operativa según permisos.

## Diseño visual
Paleta de referencia:
- Lavanda principal: `#9B82B6` (o variante aprobada `#A29BFE`).
- Ciruela: `#4A2E35` (o `#3B2C35`).
- Acento suave: `#E8F5E9` (o `#C7F9CC`).
Definir tokens finales una sola vez en `styles/`; comprobar contraste y estados de foco.

## Principios
- Responsive desde móvil.
- Navegación consistente y accesible.
- Mostrar acciones según rol, pero protegerlas también en Backend.
- Estados de carga, vacío, error y éxito explícitos.
- Formularios con etiquetas visibles, mensajes junto al campo y resumen de errores.
