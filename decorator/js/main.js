import { ComercialInfo } from "./comercial-info.js";
import { PriceProduct } from "./prices.js";
import { ProductComponent } from "./product.js";

const productComponent = new ProductComponent("Cerveza");
console.log(productComponent.getDetail()); // Cerveza

// envoltorio 1
const comercialInfoProduct = new ComercialInfo(productComponent, "Grupo modelo", "Corona");
console.log(comercialInfoProduct.getDetail()); // Grupo modelo Corona Cerveza

// envoltorio 2
const priceProduct = new PriceProduct(productComponent, "1000");
console.log(priceProduct.getDetail()); // Cerveza $ 1000