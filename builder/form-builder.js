// form-builder.js - El "Constructor" que ensambla el producto paso a paso
import Form from './form.js';

class FormBuilder {
  constructor(action, method = 'GET') {
    this.form = new Form(action, method);
  }

  addText(name, text) {
    this.form.addField({ type: 'text', name, text });
    return this; // Devolvemos 'this' para permitir encadenamiento (fluent interface)
  }

  addEmail(name, text) {
    this.form.addField({ type: 'email', name, text });
    return this;
  }

  addPassword(name, text) {
    this.form.addField({ type: 'password', name, text });
    return this;
  }

  build() {
    return this.form;
  }
}

export default FormBuilder;
