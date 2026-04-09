import { ProductComponent } from "./product.js";

export class PriceProduct extends ProductComponent {
    constructor(productComponent, price) {
        super(productComponent.name);
        this.productComponent = productComponent;
        this.price = price;
    }

    getDetail() {
        return `${this.productComponent.getDetail()} $ ${this.price}`;
    }
}