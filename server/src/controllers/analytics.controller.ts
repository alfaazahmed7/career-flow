import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError.js";
import { getJobSearchAnalyticsService } from "../services/analytics.service.js";
import type { AnalyticsRange } from "../types/analytics.type.js";

const ALLOWED_RANGES: AnalyticsRange[] = [
    "7d",
    "30d",
    "3m",
    "6m",
    "12m",
    "all",
    "custom",
];

const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateOnly(value: string): boolean {
    if (!DATE_ONLY_PATTERN.test(value)) return false;
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime());
}

export const getJobSearchAnalytics = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            throw new AppError("Unauthorized.", 401);
        }

        const rawRange = typeof req.query.range === "string" ? req.query.range : "30d";

        if (!ALLOWED_RANGES.includes(rawRange as AnalyticsRange)) {
            throw new AppError(
                "Invalid range. Expected one of: 7d, 30d, 3m, 6m, 12m, all, custom.",
                400
            );
        }

        const range = rawRange as AnalyticsRange;
        const from = typeof req.query.from === "string" ? req.query.from : undefined;
        const to = typeof req.query.to === "string" ? req.query.to : undefined;

        if (range === "custom") {
            if (!from || !to) {
                throw new AppError(
                    "from and to query parameters are required when range=custom.",
                    400
                );
            }

            if (!isValidDateOnly(from) || !isValidDateOnly(to)) {
                throw new AppError(
                    "from and to must be valid dates in YYYY-MM-DD format.",
                    400
                );
            }

            if (from > to) {
                throw new AppError("from must be earlier than or equal to to.", 400);
            }
        }

        const analytics = await getJobSearchAnalyticsService(userId, range, from, to);

        res.status(200).json({
            success: true,
            message: "Job search analytics fetched successfully.",
            analytics,
        });
    } catch (error) {
        next(error);
    }
};