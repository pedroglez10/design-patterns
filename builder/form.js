// form.js - El "Producto" complejo que queremos construir

class Form {
  constructor(action, method) {
    this.action = action;
    this.method = method;
    this.fields = [];
  }

  addField(field) {
    this.fields.push(field);
  }

  render() {
    console.log(`<form action="${this.action}" method="${this.method}">`);
    this.fields.forEach(field => {
      console.log(`  <input type="${field.type}" name="${field.name}" placeholder="${field.text}">`);
    });
    console.log(`  <button type="submit">Enviar</button>`);
    console.log(`</form>`);
  }
}

export default Form;
