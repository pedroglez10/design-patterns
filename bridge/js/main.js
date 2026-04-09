import { DarkTheme, LightTheme } from './theme.js';
import { AboutPage, ProjectsPage } from './page.js';

console.log("=== Patrón Bridge ===");

// 1. Instanciamos las implementaciones (Temas)
const darkTheme = new DarkTheme();
const lightTheme = new LightTheme();

// 2. Instanciamos las abstracciones (Páginas Web) pasándoles la implementación
const aboutDark = new AboutPage(darkTheme);
const aboutLight = new AboutPage(lightTheme);

const projectsDark = new ProjectsPage(darkTheme);
const projectsLight = new ProjectsPage(lightTheme);

// 3. Ejecutamos los métodos para verificar su independencia e interoperabilidad
console.log(aboutDark.getContent());
console.log(aboutLight.getContent());

console.log("------------------------");

console.log(projectsDark.getContent());
console.log(projectsLight.getContent());
