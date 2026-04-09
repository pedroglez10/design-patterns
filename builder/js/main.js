import { PersonBuilder } from "./person-builder.js";

const personBuilder = new PersonBuilder();
const form = personBuilder.setName("Pedro")
                          .setLastName("García")
                          .addHobby("Jugar fútbol")
                          .build();

console.log(form);
console.log(form.getInfo());