# Patrón State

El patrón **State** (Estado) es un patrón de diseño de comportamiento que permite a un objeto alterar su comportamiento cuando su estado interno cambia. Desde la perspectiva de quien lo usa, parece como si el objeto hubiera cambiado de clase.

## Conceptos Clave
- **Contexto**: Mantiene una referencia a una instancia de un estado concreto y delega todo el trabajo específico del estado a este objeto (ej: `DocumentContext`).
- **Estado (State)**: Define una interfaz genérica que encapsula el comportamiento asociado a un estado particular del contexto.
- **Estados Concretos**: Son clases separadas que implementan los comportamientos específicos (`DraftState`, `ModerationState`, `PublishedState`).

## Aplicación en Front-End
En el desarrollo front-end moderno (con React, Vue o Vanilla JS), las máquinas de estado son muy útiles:
- Componentes de UI que renderizan de distinto modo dependiendo de si están cargando (`Loading`), con datos (`Success`), o con error (`Error`).
- Procesos de carrito de compra (Pendiente, Pagado, Enviado, Entregado).
- Pasos de un formulario multipaso (Wizards).
- Control de un reproductor de medios (Play, Pause, Stop).

## Ventajas
- **Principio de Responsabilidad Única**: Organiza el código relacionado con un estado particular en su propia clase.
- **Principio de Abierto/Cerrado**: Facilita añadir nuevos estados sin modificar las clases de estados existentes o el contexto.
- Simplifica el código del contexto eliminando grandes condicionales `if` o `switch` (típicamente llamados "máquinas de estado sucias").

## Estructura del Ejemplo
En esta implementación:
- **Ejemplo JavaScript (`state/js/`)**:
  - `documentContext.js`: Representa el documento con el que interactúa el usuario.
  - `states.js`: Contiene la definición base `State` y sus representaciones concretas `DraftState`, `ModerationState` y `PublishedState`.
  - Conforme avanza el proceso de `publish()`, el mismo objeto `DocumentContext` va alterando dinámicamente cómo responde ante esa acción.
- **Ejemplo TypeScript (`state/ts/`)**:
  - `documentContext.ts` y `states.ts`: Contienen la misma lógica pero asegurada mediante las interfaces (`State`) y el sistema estricto de tipado que proporciona TypeScript, haciendo que el contexto y los estados concretos deban adherirse rigurosamente a la forma correcta en sus referencias circulares.
