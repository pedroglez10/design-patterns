import { Person } from './person';

interface IPersonBuilder {
  setName(name: string): this;
  setLastName(lastName: string): this;
  setAge(age: number): this;
  setCountry(country: string): this;
  setCity(city: string): this;
  addHobby(hobby: string): this;
  build(): Person;
  reset(): void;
}

export class PersonBuilder implements IPersonBuilder {
  private name: string = '';
  private lastName: string = '';
  private age: number = 0;
  private country: string = '';
  private city: string = '';
  private hobbies: string[] = [];

  constructor() {
    this.reset();
  }

  reset(): void {
    this.name = '';
    this.lastName = '';
    this.age = 0;
    this.country = '';
    this.city = '';
    this.hobbies = [];
  }

  setName(name: string): this {
    this.name = name;
    return this;
  }

  setLastName(lastName) {
    this.lastName = lastName;
    return this;
  }

  setAge(age: number): this {
    this.age = age;
    return this;
  }

  setCountry(country: string): this {
    this.country = country;
    return this;
  }

  setCity(city: string): this {
    this.city = city;
    return this;
  }

  addHobby(hobby: string): this {
    this.hobbies.push(hobby);
    return this;
  }

  build(): Person {
    const person = new Person(
      this.name,
      this.lastName,
      this.age,
      this.country,
      this.city,
      this.hobbies
    );
    this.reset();
    return person;
  }
}
