import { CreateProductRequestDto } from "@/application/dto/product/create-product-request-dto";
import { Product } from "@/domain/entities/product";
import { ProductRepository } from "@/domain/repositories/product/product-repository";

export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute(createProductRequest: CreateProductRequestDto, accessToken: string): Promise<Product> {
    return this.productRepository.createProduct(createProductRequest, accessToken);
  }
}
