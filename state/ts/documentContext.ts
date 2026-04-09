export interface State {
    setContext(context: DocumentContext): void;
    publish(): void;
    render(): string;
}

export class DocumentContext {
    private state: State;

    constructor(initialState: State) {
        this.state = initialState;
        this.state.setContext(this);
    }

    public setState(state: State): void {
        this.state = state;
        this.state.setContext(this);
    }

    public publish(): void {
        this.state.publish();
    }

    public render(): string {
        return this.state.render();
    }
}
