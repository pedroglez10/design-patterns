import { DocumentContext } from './documentContext.js';
import { DraftState } from './states.js';

const doc = new DocumentContext();

// Inicializamos el documento en estado borrador
doc.setState(new DraftState());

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
