import { Subject } from "./subject.js";
import { Observer } from "./observer.js";

const subject = new Subject();
const obs1 = new Observer(data => {
    document.getElementById("print").textContent = data;
});

subject.subscribe(obs1);

document.getElementById("myInput").addEventListener("input", (e) => {
    subject.notify(e.target.value);
});