import { ProductCategory } from "@/domain/entities/product";
import { ProductRepository } from "@/domain/repositories/product/product-repository";

export class GetProductCategoriesUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute(): Promise<ProductCategory[]> {
    return this.productRepository.getCategories();
  }
}
