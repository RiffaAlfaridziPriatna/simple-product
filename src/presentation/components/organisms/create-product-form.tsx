"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChangeEvent, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/presentation/components/atoms/button";
import { Input } from "@/presentation/components/atoms/input";
import { Notification } from "@/presentation/components/atoms/notification";
import { useCreateProduct } from "@/presentation/hooks/product/use-create-product";
import { useProductCategories } from "@/presentation/hooks/product/use-product-categories";
import { appRoutes } from "@/shared/constants/routes";
import {
  CreateProductFormValues,
  createProductSchema,
} from "@/shared/validators/product/create-product-schema";

export function CreateProductForm() {
  const router = useRouter();
  const createProductMutation = useCreateProduct();
  const {
    data: categories = [],
    isLoading: isLoadingCategories,
    isError: isCategoriesError,
  } = useProductCategories();
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<CreateProductFormValues>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      title: "",
      price: 0,
      description: "",
      categoryId: 1,
    },
  });

  const [selectedImageFiles, setSelectedImageFiles] = useState<File[]>([]);
  const [imagePreviewSources, setImagePreviewSources] = useState<string[]>([]);

  useEffect(() => {
    if (categories.length === 0) {
      return;
    }

    const currentCategoryId = getValues("categoryId");
    const hasCurrentCategory = categories.some(
      (category) => category.id === currentCategoryId
    );

    if (!hasCurrentCategory) {
      setValue("categoryId", categories[0].id, { shouldValidate: true });
    }
  }, [categories, getValues, setValue]);

  useEffect(() => {
    return () => {
      imagePreviewSources.forEach((previewSource) =>
        URL.revokeObjectURL(previewSource)
      );
    };
  }, [imagePreviewSources]);

  useEffect(() => {
    if (!createProductMutation.isSuccess) {
      return;
    }

    const redirectTimeout = setTimeout(() => {
      router.push(appRoutes.products);
      router.refresh();
    }, 3000);

    return () => clearTimeout(redirectTimeout);
  }, [createProductMutation.isSuccess, router]);

  const handleImagesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    imagePreviewSources.forEach((previewSource) =>
      URL.revokeObjectURL(previewSource)
    );

    const previewSources = selectedFiles.map((file) =>
      URL.createObjectURL(file)
    );
    setSelectedImageFiles(selectedFiles);
    setImagePreviewSources(previewSources.slice(0, 3));
  };

  const onSubmit = async (values: CreateProductFormValues) => {
    await createProductMutation.mutateAsync({
      formValues: values,
      imageFiles: selectedImageFiles,
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex w-full max-w-xl flex-col gap-4"
    >
      <Input
        label="Title"
        error={errors.title?.message}
        {...register("title")}
      />
      <Input
        label="Price"
        type="number"
        error={errors.price?.message}
        {...register("price", { valueAsNumber: true })}
      />
      <Input
        label="Description"
        error={errors.description?.message}
        {...register("description")}
      />
      <label className="flex w-full flex-col gap-2 text-sm">
        <span className="font-medium text-slate-700">Category</span>
        <select
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none transition focus:border-slate-500"
          {...register("categoryId", { valueAsNumber: true })}
          disabled={isLoadingCategories}
        >
          {categories.length === 0 && (
            <option value={1}>No category available</option>
          )}
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.categoryId?.message && (
          <span className="text-xs text-red-600">
            {errors.categoryId.message}
          </span>
        )}
      </label>
      <label className="flex w-full flex-col gap-2 text-sm">
        <span className="font-medium text-slate-700">Images</span>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImagesChange}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none transition file:mr-3 file:rounded-md file:border-0 file:bg-slate-900 file:px-3 file:py-1 file:text-white hover:file:bg-slate-700 focus:border-slate-500"
        />
        <span className="text-xs text-slate-500">
          Upload one or more images. Files will be uploaded to the API before
          product submission.
        </span>
      </label>
      {imagePreviewSources.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {imagePreviewSources.map((imageSource) => (
            <Image
              key={imageSource}
              src={imageSource}
              alt="Uploaded preview"
              width={200}
              height={200}
              className="h-24 w-full rounded-md border border-slate-200 object-cover"
            />
          ))}
        </div>
      )}
      {isCategoriesError && (
        <Notification variant="error" message="Failed to load categories." />
      )}

      {createProductMutation.isError && (
        <Notification variant="error" message="Failed to create product." />
      )}
      {createProductMutation.isSuccess && (
        <Notification
          variant="success"
          message="Product created successfully."
        />
      )}
      <Button
        type="submit"
        disabled={
          createProductMutation.isPending || createProductMutation.isSuccess
        }
      >
        {createProductMutation.isPending && "Saving..."}
        {createProductMutation.isSuccess && "Redirecting..."}
        {!createProductMutation.isPending &&
          !createProductMutation.isSuccess &&
          "Save"}
      </Button>
    </form>
  );
}
