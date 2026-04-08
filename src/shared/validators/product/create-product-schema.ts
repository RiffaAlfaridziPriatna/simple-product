import { z } from "zod";

export const createProductSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(150, "Title must be at most 150 characters"),
  price: z.number().finite("Price must be a number"),
  description: z.string().optional(),
  categoryId: z.number().int("Category is required"),
  images: z.array(z.string()).optional(),
});

export type CreateProductFormValues = z.infer<typeof createProductSchema>;
