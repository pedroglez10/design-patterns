export interface Theme {
    getBackgroundColor(): string;
    getTextColor(): string;
}

export class DarkTheme implements Theme {
    getBackgroundColor(): string {
        return '#121212';
    }

    getTextColor(): string {
        return '#ffffff';
    }
}

export class LightTheme implements Theme {
    getBackgroundColor(): string {
        return '#ffffff';
    }

    getTextColor(): string {
        return '#333333';
    }
}
