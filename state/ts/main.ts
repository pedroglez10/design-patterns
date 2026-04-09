import { DocumentContext } from './documentContext';
import { DraftState } from './states';

// Inicializamos el documento en estado borrador (DraftState)
const doc = new DocumentContext(new DraftState());

console.log("------------------------");
console.log("Estado UI:", doc.render());
doc.publish();

console.log("------------------------");
console.log("Estado UI:", doc.render());
doc.publish();

console.log("------------------------");
console.log("Estado UI:", doc.render());
doc.publish();

console.log("------------------------");
