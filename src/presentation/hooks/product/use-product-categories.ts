"use client";

import { GetProductCategoriesUseCase } from "@/application/use-cases/product/get-product-categories";
import { FakeProductRepository } from "@/infrastructure/repositories/product/fake-product-repository";
import { useQuery } from "@tanstack/react-query";

export function useProductCategories() {
  return useQuery({
    queryKey: ["product-categories"],
    queryFn: async () => {
      const getProductCategoriesUseCase = new GetProductCategoriesUseCase(
        new FakeProductRepository(),
      );
      return getProductCategoriesUseCase.execute();
    },
  });
}
