import { ProductComponent } from "./product.js";

export class ComercialInfo extends ProductComponent {
    constructor(productComponent, tradeName, brand) {
        super(productComponent.name);
        this.productComponent = productComponent;
        this.tradeName = tradeName;
        this.brand = brand;
    }

    getDetail() {
        return `${this.tradeName} ${this.brand} ${this.productComponent.getDetail()}`;
    }
}