import { PersonBuilder } from './person-builder';

const personBuilder = new PersonBuilder();

const person = personBuilder
  .setName('Juan')
  .setLastName('Pérez')
  .setAge(30)
  .setCountry('España')
  .setCity('Madrid')
  .addHobby('Programar')
  .addHobby('Leer')
  .build();

console.log('--- Persona Creada con TS Builder ---');
console.log(person.getInfo());

// Crear otra persona rápidamente
const anotherPerson = personBuilder
  .setName('Maria')
  .setLastName('García')
  .setAge(25)
  .setCountry('México')
  .setCity('CDMX')
  .build();

console.log('--- Segunda Persona ---');
console.log(anotherPerson.getInfo());
