import { Router } from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { getDashboardOverview } from "../controllers/overview.controller.js";

const router = Router();

router.get("/overview/dashboard", protect, getDashboardOverview);

export default router;