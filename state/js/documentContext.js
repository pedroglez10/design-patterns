export class DocumentContext {
    constructor() {
        this.state = null;
    }

    setState(state) {
        this.state = state;
        this.state.setContext(this);
    }

    publish() {
        this.state.publish();
    }

    render() {
        return this.state.render();
    }
}
