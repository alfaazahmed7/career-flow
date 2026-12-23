import type { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import { getDashboardOverviewService } from "../services/overview.service.js";
import type { DashboardOverview } from "../types/overview.type.js";

export const getDashboardOverview = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            throw new AppError("Unauthorized.", 401);
        }

        const overview: DashboardOverview = await getDashboardOverviewService(userId);

        res.status(200).json({
            success: true,
            message: "Dashboard overview fetched successfully.",
            overview,
        });
    } catch (error) {
        next(error);
    }
};