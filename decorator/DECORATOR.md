# Patrón Decorator (Decorador)

El patrón de diseño estructural **Decorator** permite añadir de forma dinámica nuevos comportamientos o responsabilidades a un objeto sin tener que modificar su estructura original (su clase subyacente). Es una excelente alternativa a la creación de múltiples subclases para combinar comportamientos.

## Conceptos Clave
1. **Component (Componente Original):** Define la interfaz de los objetos que pueden tener responsabilidades añadidas (ej. `ProductComponent`).
2. **Concrete Component:** El objeto al que se le añadirán responsabilidades.
3. **Decorator (Decorador Base):** Mantiene una referencia a un objeto Component y define una interfaz que cumple con la del Componente original.
4. **Concrete Decorators:** Extienden la funcionalidad del Componente añadiendo estado o alterando el comportamiento de los métodos antes/después de llamar al objeto envuelto (ej. `ComercialInfo`, `PriceProduct`).

## Uso en Front-End
En aplicaciones modernas y librerías UI, el Decorator es extremadamente común para:
- **Componentes de UI (Higher-Order Components en React):** Envolver un componente existente para inyectarle estilos extra, comportamiento de temas (Dark Mode) o validación de autenticación.
- **Intercepción de peticiones (Axios/Fetch):** Decoradores que agregan headers de autenticación o logging antes de hacer la petición HTTP real.
- **Validaciones en Modelos/Formularios:** Decoradores de clase/propiedad (ej. en Angular o TypeScript) como `@Input()`, `@Component()` o `@IsEmail()` que envuelven la clase original para añadir metadatos.

## El Ejemplo del Proyecto

En esta carpeta contamos con un ejemplo base enfocado en la venta de productos:

1. **`product.js`**: `ProductComponent` es el objeto base simple que devuelve su nombre en el método `getDetail()`.
2. **`decorator.js`**: `productDecorator` actúa como el contenedor intermedio que simplemente delega el llamado a `getDetail()`.
3. **`comercial-info.js`** y **`prices.js`**: Son los *Concrete Decorators*. Cada uno toma el `ProductComponent` y *envuelve* el llamado a `getDetail()` añadiendo información comercial (Marca/Grupo) o un Precio, respectivamente.
4. **`main.js`**: Demuestra cómo puedes agarrar una simple "Cerveza" y envolverla paso a paso (`envoltorio 1` y `envoltorio 2`) para modificar progresivamente su salida sin re-escribir la lógica base.

> *Nota:* Aunque en JavaScript moderno (ES6+) el patrón Decorator puro usando herencia explícita es válido, en TypeScript y frameworks modernos a menudo se prefiere la sintaxis nativa de decoradores de clase o métodos (e.g. `@Decorador`).
