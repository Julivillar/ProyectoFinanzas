import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware";
import { createTransaction, deleteTransaction, getTransactions, updateTransaction } from "../controllers/transaction.controller";
import { validate } from "../middlewares/validate";
import { createTransactionSchema, updateTransactionSchema } from "../schemas/transaction.schema";
import { validateQuery } from "../middlewares/validateQuery";
import { transactionFilterSchema } from "../schemas/transaction.schema";


const router = Router();

router.post("/", requireAuth, validate(createTransactionSchema), createTransaction);
router.get("/", requireAuth, validateQuery(transactionFilterSchema), getTransactions);
router.put("/:id", requireAuth, validate(updateTransactionSchema), updateTransaction);
router.delete("/:id", requireAuth, deleteTransaction);

export default router;
