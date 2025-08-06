// src/schemas/transaction.schema.ts
import { z } from "zod";

export const transactionSchema = z.object({
  amount: z.number().min(0.01, "El monto debe ser mayor a 0"),
  type: z.enum(["income", "expense"]),
  category: z.string().min(1, "La categoría es obligatoria"),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "La fecha no tiene un formato válido",
  }),
  description: z.string().optional(),
});

export type TransactionInput = z.infer<typeof transactionSchema>;
