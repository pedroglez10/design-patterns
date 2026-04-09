export class Person {
  constructor(
    public name: string,
    public lastName: string,
    public age: number,
    public country: string,
    public city: string,
    public hobbies: string[]
  ) {}

  getFullName(): string {
    return `${this.name} ${this.lastName}`;
  }

  getInfo(): string {
    return `${this.getFullName()}, ${this.age} años, vive en ${this.city}, ${this.country}. Hobbies: ${this.hobbies.join(', ')}.`;
  }
}
