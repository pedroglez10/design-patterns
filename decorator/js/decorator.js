export class productDecorator {
    constructor(productDecorator) {
        this.productDecorator = productDecorator;
    }

    getDetail() {
        this.productDecorator.getDetail();
    }
}
