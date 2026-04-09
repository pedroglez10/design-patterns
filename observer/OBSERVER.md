# Observer 
Define una relación 1 a muchos cuando un objeto (el Subject/Observable) cambia de estado o emite un evento, notifica automáticamente a todos sus Observers/Suscriptores.

## Sirve para desacoplar:
Quien produce cambios/eventos (Subject)
De quienes reaccionan (Observers)

## Estructura
- Subject / Observable: mantiene una lista de observers y los notifica.
- Observer: se “suscribe” y recibe actualizaciones (callback o método update).

## Operaciones típicas:
- subscribe / addObserver
- unsubscribe / removeObserver
- Notify / refresh
