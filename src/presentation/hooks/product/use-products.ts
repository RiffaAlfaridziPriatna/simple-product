"use client";

import { GetProductsUseCase } from "@/application/use-cases/product/get-products";
import { FakeProductRepository } from "@/infrastructure/repositories/product/fake-product-repository";
import { queryKeys } from "@/shared/constants/query-keys";
import { useQuery } from "@tanstack/react-query";

function sortProductsByLatest(productA: { id: number }, productB: { id: number }) {
  return productB.id - productA.id;
}

export function useProducts() {
  return useQuery({
    queryKey: queryKeys.products,
    queryFn: async () => {
      const getProductsUseCase = new GetProductsUseCase(new FakeProductRepository());
      const products = await getProductsUseCase.execute();
      return [...products].sort(sortProductsByLatest);
    },
  });
}
