export interface CreateProductRequestDto {
  title: string;
  price: number;
  description?: string;
  categoryId: number;
  images?: string[];
}
