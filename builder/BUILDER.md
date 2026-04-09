# Patrón Builder

El patrón **Builder** separa la construcción de un objeto complejo de su representación, permitiendo crear distintos tipos y representaciones de un objeto con el mismo proceso de construcción.

## Uso en el Front-End
En el desarrollo moderno de Front-End, el patrón Builder es extremadamente útil para:
- Crear configuraciones complejas (ej. opciones para inicializar un carrusel, un gráfico de datos o un modal).
- Construir peticiones a APIs con múltiples parámetros, cabeceras y configuraciones opcionales.
- Generar estructuras de componentes UI dinámicos paso a paso mediante encadenamiento de métodos (*fluent interface*).

## Ejemplo
En este directorio encontrarás un ejemplo de un `FormBuilder` (Constructor de Formularios HTML). Este constructor nos permite configurar dinámicamente qué campos tendrá un formulario antes de "construirlo" (renderizarlo).
