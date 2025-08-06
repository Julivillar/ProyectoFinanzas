import { z } from "zod";


export const categorySchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  type: z.enum(["income", "expense"]),
  color: z
    .string()
    .regex(/^#([0-9A-Fa-f]{3}){1,2}$/, "Color inválido (usa formato HEX)")
    .optional(),
});

export type CategoryInput = z.infer<typeof categorySchema>;
