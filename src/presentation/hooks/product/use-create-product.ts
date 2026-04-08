"use client";

import { UploadProductImagesUseCase } from "@/application/use-cases/file/upload-product-images";
import { CreateProductUseCase } from "@/application/use-cases/product/create-product";
import { FakeFileRepository } from "@/infrastructure/repositories/file/fake-file-repository";
import { FakeProductRepository } from "@/infrastructure/repositories/product/fake-product-repository";
import { queryKeys } from "@/shared/constants/query-keys";
import { CreateProductFormValues } from "@/shared/validators/product/create-product-schema";
import { useAuthStore } from "@/store/auth-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const DEFAULT_PRODUCT_IMAGE_URL = "https://placehold.co/600x400";

interface CreateProductMutationInput {
  formValues: CreateProductFormValues;
  imageFiles: File[];
}

export function useCreateProduct() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      formValues,
      imageFiles,
    }: CreateProductMutationInput) => {
      if (!accessToken) {
        throw new Error("Please login first");
      }

      const uploadProductImagesUseCase = new UploadProductImagesUseCase(
        new FakeFileRepository()
      );
      const createProductUseCase = new CreateProductUseCase(
        new FakeProductRepository()
      );
      const uploadedImageUrls = await uploadProductImagesUseCase.execute(
        imageFiles
      );
      const imageUrls =
        uploadedImageUrls.length > 0
          ? uploadedImageUrls
          : [DEFAULT_PRODUCT_IMAGE_URL];

      return createProductUseCase.execute(
        {
          title: formValues.title,
          price: formValues.price,
          description: formValues.description,
          categoryId: formValues.categoryId,
          images: imageUrls,
        },
        accessToken
      );
    },
    onSuccess: (newProduct) => {
      queryClient.setQueryData(queryKeys.products, (oldProducts: unknown) => {
        if (!Array.isArray(oldProducts)) {
          return [newProduct];
        }

        return [newProduct, ...oldProducts].sort(
          (productA, productB) => productB.id - productA.id
        );
      });
    },
  });
}
