export class Observer {
	constructor(fn) {
		this.fn =fn;
	}

	refresh(data) {
		this.fn(data);
	}
}