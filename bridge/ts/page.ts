import { Theme } from './theme';

export abstract class WebPage {
    protected theme: Theme;

    constructor(theme: Theme) {
        this.theme = theme;
    }

    abstract getContent(): string;
}

export class AboutPage extends WebPage {
    public getContent(): string {
        return `Página "Acerca de" renderizada. Fondo: ${this.theme.getBackgroundColor()}, Texto: ${this.theme.getTextColor()}`;
    }
}

export class ProjectsPage extends WebPage {
    public getContent(): string {
        return `Página "Proyectos" renderizada. Fondo: ${this.theme.getBackgroundColor()}, Texto: ${this.theme.getTextColor()}`;
    }
}
