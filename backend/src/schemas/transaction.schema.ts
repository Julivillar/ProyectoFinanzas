import { z } from "zod";

export const createTransactionSchema = z.object({
  amount: z.number().min(0.01, "El monto debe ser mayor a 0"),
  type: z.enum(["income", "expense"]),
  category: z.string().min(1, "La categoría es obligatoria"),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "La fecha no tiene un formato válido",
  }),
  description: z.string().optional(),
});

export const transactionFilterSchema = z.object({
  type: z.enum(["income", "expense"]).optional(),
  from: z.string().optional(),
  to: z.string().optional(),
  category: z.string().optional(),
});

export const updateTransactionSchema = z.object({
  amount: z.number().min(0.01).optional(),
  type: z.enum(["income", "expense"]).optional(),
  category: z.string().min(1).optional(),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Fecha inválida",
  }).optional(),
  description: z.string().optional(),
});


export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
