export class State {
    setContext(context) {
        this.context = context;
    }

    publish() {
        throw new Error("El método publish() debe ser implementado.");
    }

    render() {
        throw new Error("El método render() debe ser implementado.");
    }
}

export class DraftState extends State {
    publish() {
        console.log("El documento pasó de Borrador a Moderación.");
        this.context.setState(new ModerationState());
    }

    render() {
        console.log("Renderizando en modo Borrador.");
        return "Borrador";
    }
}

export class ModerationState extends State {
    publish() {
        console.log("El documento pasó de Moderación a Publicado.");
        this.context.setState(new PublishedState());
    }

    render() {
        console.log("Renderizando en modo Moderación.");
        return "Moderación";
    }
}

export class PublishedState extends State {
    publish() {
        console.log("El documento ya está publicado. No se puede volver a publicar.");
    }

    render() {
        console.log("Renderizando en modo Publicado.");
        return "Publicado";
    }
}
