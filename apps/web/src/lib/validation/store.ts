import { z } from "zod";

export const createStoreSchema = z.object({
  name: z.string().min(2, "Store name must be at least 2 characters"),
  description: z
    .string()
    .min(10, "Tell buyers a bit more — at least 10 characters")
    .max(300, "Keep it under 300 characters"),
  location: z.string().min(2, "Location is required"),
});

export type CreateStoreValues = z.infer<typeof createStoreSchema>;