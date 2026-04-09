export class WebPage {
    constructor(theme) {
        this.theme = theme;
    }

    getContent() {
        throw new Error("El método getContent() debe ser implementado.");
    }
}

export class AboutPage extends WebPage {
    getContent() {
        return `Página "Acerca de" renderizada. Fondo: ${this.theme.getBackgroundColor()}, Texto: ${this.theme.getTextColor()}`;
    }
}

export class ProjectsPage extends WebPage {
    getContent() {
        return `Página "Proyectos" renderizada. Fondo: ${this.theme.getBackgroundColor()}, Texto: ${this.theme.getTextColor()}`;
    }
}
