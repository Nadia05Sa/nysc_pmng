# 05. Componentes reutilizables

## Estructura
```text
components/
├── common/
│   ├── Button/
│   ├── Input/
│   ├── Select/
│   ├── Modal/
│   ├── Alert/
│   ├── EmptyState/
│   ├── LoadingState/
│   └── StatusBadge/
├── forms/
│   ├── FormField/
│   ├── FormActions/
│   └── ConfirmDialog/
└── layout/
    ├── AppShell/
    ├── Sidebar/
    ├── Header/
    ├── MobileNavigation/
    └── PageHeader/
```

## Criterios para reutilizar
Crear un componente compartido cuando:
- se repite en varias pantallas;
- conserva el mismo comportamiento;
- puede configurarse mediante props claras;
- mejora consistencia y accesibilidad.

No crear abstracciones prematuras para componentes usados una sola vez.

## Componentes base
- `Button`: variantes primary, secondary, danger y estados loading/disabled.
- `FormField`: etiqueta, control, ayuda y error.
- `StatusBadge`: texto y estilo por estado; no depender solo del color.
- `Modal`: foco atrapado, Escape, cierre accesible y confirmación si hay cambios.
- `EmptyState`: explicación y acción opcional.
- `AppShell`: estructura común sin mezclar permisos de negocio.

## Convenciones
- Componentes en PascalCase.
- Hooks con prefijo `use`.
- Props tipadas.
- Evitar componentes gigantes; separar subcomponentes cuando exista una responsabilidad clara.
- No poner llamadas HTTP directamente dentro de componentes visuales genéricos.
