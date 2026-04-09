export class Theme {
    getBackgroundColor() {
        throw new Error("El método getBackgroundColor() debe ser implementado.");
    }

    getTextColor() {
        throw new Error("El método getTextColor() debe ser implementado.");
    }
}

export class DarkTheme extends Theme {
    getBackgroundColor() {
        return '#121212';
    }

    getTextColor() {
        return '#ffffff';
    }
}

export class LightTheme extends Theme {
    getBackgroundColor() {
        return '#ffffff';
    }

    getTextColor() {
        return '#333333';
    }
}
