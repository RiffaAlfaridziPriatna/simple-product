import { Product, ProductCategory } from "@/domain/entities/product";

export interface CreateProductPayload {
  title: string;
  price: number;
  description?: string;
  categoryId: number;
  images?: string[];
}

export interface ProductRepository {
  getProducts(): Promise<Product[]>;
  getCategories(): Promise<ProductCategory[]>;
  createProduct(payload: CreateProductPayload, accessToken: string): Promise<Product>;
}
