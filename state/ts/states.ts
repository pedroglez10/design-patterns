import { DocumentContext, State } from './documentContext';

export abstract class BaseState implements State {
    protected context!: DocumentContext;

    public setContext(context: DocumentContext): void {
        this.context = context;
    }

    public abstract publish(): void;
    public abstract render(): string;
}

export class DraftState extends BaseState {
    public publish(): void {
        console.log("El documento pasó de Borrador a Moderación.");
        this.context.setState(new ModerationState());
    }

    public render(): string {
        console.log("Renderizando en modo Borrador.");
        return "Borrador";
    }
}

export class ModerationState extends BaseState {
    public publish(): void {
        console.log("El documento pasó de Moderación a Publicado.");
        this.context.setState(new PublishedState());
    }

    public render(): string {
        console.log("Renderizando en modo Moderación.");
        return "Moderación";
    }
}

export class PublishedState extends BaseState {
    public publish(): void {
        console.log("El documento ya está publicado. No se puede volver a publicar.");
    }

    public render(): string {
        console.log("Renderizando en modo Publicado.");
        return "Publicado";
    }
}
