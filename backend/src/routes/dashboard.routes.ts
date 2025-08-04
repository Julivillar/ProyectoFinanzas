import { Router } from "express";
import { requireAuth } from "../middlewares/auth.middleware";
import { getSummary, getByCategory, getTimeSummary } from "../controllers/dashboard.controller";


const router = Router();

router.get("/summary", requireAuth, getSummary);
router.get("/by-category", requireAuth, getByCategory);
router.get("/time-summary", requireAuth, getTimeSummary);
export default router;

