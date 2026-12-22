import { NextFunction, Request, Response } from "express";
import { createInterviewService, getMyInterviewsService } from "../services/interview.service.js";
import AppError from "../utils/AppError.js";

const allowedInterviewTypes = [
    "hr",
    "technical",
    "screening",
    "behavioral"
] as const;

export const createInterview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session", 401);
        }

        const { application_id, type, date, time, duration_minutes, location, meeting_url } = req.body;

        if (!application_id || !type || !date || !time || duration_minutes === undefined || duration_minutes === null) {
            throw new AppError("application_id, type, date, time and duration_minutes are required", 400);
        }

        if (!allowedInterviewTypes.includes(type)) {
            throw new AppError("Invalid interview type", 400);
        }

        const duration = Number(duration_minutes);
        if (!Number.isInteger(duration) || duration <= 0) {
            throw new AppError("duration_minutes must be a positive number", 400);
        }

        const interview = await createInterviewService({
            user_id: userId,
            application_id,
            type,
            date,
            time,
            duration_minutes: duration,
            location,
            meeting_url
        });

        return res.status(201).json({
            success: true,
            message: "Interview created successfully",
            interview
        });
    }
    catch (error) {
        next(error);
    }
}

export const getMyInterviews = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session", 401);
        }

        const interviews = await getMyInterviewsService(userId);

        return res.status(200).json({
            success: true,
            message: 'Interviews retrieved successfully',
            interviews
        });
    }
    catch (error) {
        next(error)
    }
}