# PediControl — Frontend

Frontend web/PWA propuesto con React y TypeScript. Esta carpeta documenta presentación, navegación, formularios, componentes e integración.

## Roles
- Tutor: administra sus menores, consulta información permitida y gestiona citas.
- Pediatra: consulta agenda y atiende pacientes autorizados.
- Administrador: gestiona operación, usuarios, agenda y catálogos.

## Decisiones confirmadas
- Una clínica.
- Un tutor responsable por menor; un tutor puede tener varios menores.
- Varios pediatras.
- Reserva automática de citas.
- Paleta visual: lavanda y ciruela médica.

## Arquitectura simple
```text
src/
├── assets/
├── components/
│   ├── common/
│   ├── forms/
│   └── layout/
├── pages/
│   ├── auth/
│   ├── tutor/
│   ├── pediatra/
│   └── admin/
├── routes/
├── services/
├── hooks/
├── context/
├── types/
├── utils/
└── styles/
```

No crear una arquitectura excesiva ni duplicar componentes por rol cuando la interfaz sea realmente compartida.

## Orden de lectura para IA
1. Este README.
2. `06-rutas-y-permisos-ui.md` para navegación.
3. Documento específico de pantalla en `02-pantallas-y-flujos.md`.
4. `03-formularios-y-estados-ui.md` si hay formularios.
5. `04-integracion-api.md` para consumir servicios.
6. `05-componentes-reutilizables.md` para componentes.
7. Consultar Backend `02-reglas-de-negocio.md` cuando el comportamiento funcional esté en duda.

## Fuente de verdad
Las reglas de negocio pertenecen al Backend, en `PediControl_Backend/02-reglas-de-negocio.md`. Este frontend solo representa estados y acciones permitidas; no sustituye validaciones del servidor.
