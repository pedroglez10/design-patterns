// main.js - Código cliente demostrando el patrón Builder
import FormBuilder from './form-builder.js';

// Construcción de un formulario de Login
const loginForm = new FormBuilder('/api/login', 'POST')
  .addEmail('email', 'Correo Electrónico')
  .addPassword('password', 'Contraseña')
  .build();

console.log('--- Formulario de Login ---');
loginForm.render();

// Construcción de un formulario de Contacto
const contactForm = new FormBuilder('/api/contact')
  .addText('name', 'Nombre Completo')
  .addEmail('email', 'Correo Electrónico')
  .addText('message', 'Mensaje') // En un caso real podría ser un textarea
  .build();

console.log('--- Formulario de Contacto ---');
contactForm.render();
