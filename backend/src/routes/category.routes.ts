import { Router } from "express";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../controllers/category.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate";
import { createCategorySchema, updateCategorySchema } from "../schemas/category.schema";

const router = Router();

router.post("/", requireAuth, validate(createCategorySchema), createCategory);
router.get("/", requireAuth, getCategories);
router.put("/:id", requireAuth, validate(updateCategorySchema), updateCategory);
router.delete("/:id", requireAuth, deleteCategory);
export default router;
