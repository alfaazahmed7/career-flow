import { Router } from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { getJobSearchAnalytics } from "../controllers/analytics.controller.js";

const router = Router();

router.get("/analytics/job-search", protect, getJobSearchAnalytics);

export default router;