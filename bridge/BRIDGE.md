# Patrón Bridge

El patrón **Bridge** es un patrón de diseño estructural que divide una clase grande, o un grupo de clases estrechamente relacionadas, en dos jerarquías separadas (abstracción e implementación) que pueden desarrollarse de forma independiente entre sí.

## Conceptos Clave
- **Abstracción**: Define una interfaz de alto nivel, actuando como la capa de control. En lugar de hacer el trabajo real por sí misma, delega el trabajo en la capa de implementación. (Ej: Las páginas web `WebPage`, `AboutPage`).
- **Implementación**: Es la interfaz que provee las operaciones base para que la Abstracción pueda hacer uso de ellas. (Ej: El tema gráfico `Theme`, `DarkTheme`, `LightTheme`).

## Aplicación en Front-End
En la creación de bibliotecas de interfaz de usuario y sistemas de diseño web, es común lidiar con el cruce explosivo de características. Por ejemplo:
1. Componentes (Botones, Modales, Páginas, Navbars).
2. Temas Gráficos (Modo Oscuro, Modo Claro, Tema Halloween, Tema Moderno).

En lugar de crear subclases de cada cruce (`DarkButton`, `LightButton`, `DarkModal`, `LightModal`...), el patrón Bridge sugiere usar "Composición". Extraemos el `Tema` en una clase/objeto distinto y hacemos que el componente (`Botón`/`Página`) contenga una referencia a ese `Tema` y delegue toda lógica de colores allí.

## Ventajas
- **Independencia**: Permite desacoplar las entidades de la aplicación. Puedes añadir nuevos temas de colores y nuevas páginas de forma separada sin tocar el código preexistente de la otra parte.
- **Principio de Responsabilidad Única**: Separación estricta de responsabilidades entre el objeto de mayor nivel y la plataforma / implementación final.
- **Principio de Abierto/Cerrado**: Puedes introducir nuevas Abstracciones y nuevas Implementaciones sin temor a romper el código existente.

## Estructura del Ejemplo
En este repositorio tenemos dos subcarpetas para demostrar el patrón:
- **`js/` (Vanilla JavaScript)**: Emula el sistema por medio de clases simples. `WebPage` delega en la clase base `Theme`.
- **`ts/` (TypeScript)**: Emplea el poder de interfaces formales y clases abstractas.

Ambos ejemplos demuestran cómo podemos tener `AboutPage` y `ProjectsPage` usando al mismo tiempo `DarkTheme` o `LightTheme`, interconectándolos a voluntad por medio del constructor.
