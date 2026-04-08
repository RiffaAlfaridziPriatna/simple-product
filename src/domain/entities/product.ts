export class ProductCategory {
  constructor(
    public readonly id: number,
    public readonly name: string,
  ) {}
}

export class Product {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly price: number,
    public readonly category: ProductCategory,
    public readonly images: string[],
    public readonly description?: string,
  ) {}
}
