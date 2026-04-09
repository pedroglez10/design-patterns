export class Subject {
    constructor() {
            this.observers = []; // lista observadora
    }

    subscribe(observer) {
        this.observers.push(observer); // agrega el observador
    }

    unsubscribe(observer) {
        // elimina el observador de la lista
        this.observers = this.observers.filter(obs => obs !== observer); 
    }

    notify(data) {
        this.observers.forEach(e => {
            e.refresh(data);
        });
    }
}