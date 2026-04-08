import { Product, ProductCategory } from "@/domain/entities/product";
import {
  CreateProductPayload,
  ProductRepository,
} from "@/domain/repositories/product/product-repository";
import { apiClient } from "@/infrastructure/http/api-client";

interface ProductCategoryDto {
  id: number;
  name: string;
}

interface ProductDto {
  id: number;
  title: string;
  price: number;
  description?: string;
  category?: ProductCategoryDto;
  images?: string[];
}

function mapProductDtoToEntity(productDto: ProductDto): Product {
  const category = new ProductCategory(productDto.category?.id ?? 0, productDto.category?.name ?? "Unknown");
  return new Product(
    productDto.id,
    productDto.title,
    productDto.price,
    category,
    productDto.images ?? [],
    productDto.description,
  );
}

export class FakeProductRepository implements ProductRepository {
  async getProducts(): Promise<Product[]> {
    const productDtos = await apiClient<ProductDto[]>("/products");
    return productDtos.map(mapProductDtoToEntity);
  }

  async getCategories(): Promise<ProductCategory[]> {
    const categories = await apiClient<ProductCategoryDto[]>("/categories");
    return categories.map((category) => new ProductCategory(category.id, category.name));
  }

  async createProduct(payload: CreateProductPayload, accessToken: string): Promise<Product> {
    const productDto = await apiClient<ProductDto>("/products", {
      method: "POST",
      accessToken,
      body: JSON.stringify({
        title: payload.title,
        price: payload.price,
        description: payload.description ?? "",
        categoryId: payload.categoryId,
        images: payload.images && payload.images.length > 0 ? payload.images : undefined,
      }),
    });

    return mapProductDtoToEntity(productDto);
  }
}
