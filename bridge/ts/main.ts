import { DarkTheme, LightTheme } from './theme';
import { AboutPage, ProjectsPage } from './page';

console.log("=== Patrón Bridge en TypeScript ===");

const darkTheme = new DarkTheme();
const lightTheme = new LightTheme();

const aboutDark = new AboutPage(darkTheme);
const aboutLight = new AboutPage(lightTheme);

const projectsDark = new ProjectsPage(darkTheme);
const projectsLight = new ProjectsPage(lightTheme);

console.log(aboutDark.getContent());
console.log(aboutLight.getContent());

console.log("------------------------");

console.log(projectsDark.getContent());
console.log(projectsLight.getContent());
