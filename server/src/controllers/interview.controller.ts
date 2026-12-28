import { NextFunction, Request, Response } from "express";
import { createInterviewService, getMyInterviewsService, deleteInterviewService, updateInterviewService, getInterviewByIdService } from "../services/interview.service.js";
import { UpdateInterviewServiceData } from "../types/interview.type.js";
import AppError from "../utils/AppError.js";

const allowedInterviewTypes = [
    "hr",
    "technical",
    "screening",
    "behavioral"
] as const;

const allowedInterviewStatuses = [
    "scheduled",
    "completed",
    "cancelled",
    "rescheduled"
] as const;

const allowedInterviewOutcomes = [
    "pending",
    "passed",
    "failed"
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
        const { q, sort, order } = req.query;

        // type checking
        const search = typeof q === 'string' ? q.trim() : '';
        const sortBy = typeof sort === 'string' ? sort : 'created_at';
        const orderBy = typeof order === 'string' &&
            order.toUpperCase() === 'ASC'
            ? 'ASC'
            : 'DESC';

        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session", 401);
        }

        const interviews = await getMyInterviewsService(userId, search, sortBy, orderBy);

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

export const updateInterview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session", 401);
        }

        const { interviewId } = req.params;
        if (!interviewId || typeof interviewId !== "string") {
            throw new AppError("Invalid interview ID.", 400);
        }

        const data = req.body as UpdateInterviewServiceData;
        if (!data || typeof data !== "object" || Array.isArray(data)) {
            throw new AppError("Invalid request body.", 400);
        }

        const allowedFields = [
            "type",
            "date",
            "time",
            "duration_minutes",
            "location",
            "meeting_url",
            "status",
            "outcome",
        ];

        const filteredData = Object.fromEntries(
            Object.entries(data).filter(([key]) =>
                allowedFields.includes(key)
            )
        ) as UpdateInterviewServiceData;

        if (Object.keys(filteredData).length === 0) {
            throw new AppError("At least one valid field is required.", 400);
        }

        if (filteredData.type !== undefined && !allowedInterviewTypes.includes(filteredData.type)) {
            throw new AppError("Invalid interview type", 400);
        }

        if (filteredData.status !== undefined && !allowedInterviewStatuses.includes(filteredData.status)) {
            throw new AppError("Invalid interview status", 400);
        }

        if (filteredData.outcome !== undefined && !allowedInterviewOutcomes.includes(filteredData.outcome)) {
            throw new AppError("Invalid interview outcome", 400);
        }

        if (filteredData.duration_minutes !== undefined) {
            const duration = Number(filteredData.duration_minutes);
            if (!Number.isInteger(duration) || duration <= 0) {
                throw new AppError("duration_minutes must be a positive number", 400);
            }
        }

        if (filteredData.time !== undefined) {
            if (!/^\d{2}:\d{2}(:\d{2})?$/.test(String(filteredData.time))) {
                throw new AppError("Invalid interview time", 400);
            }
        }

        const updatedInterview = await updateInterviewService(
            interviewId,
            userId,
            filteredData
        );

        return res.status(200).json({
            success: true,
            message: "Interview updated successfully",
            interview: updatedInterview
        });
    }
    catch (error) {
        next(error);
    }
}

export const deleteInterview = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session", 401);
        }

        const { interviewId } = req.params;
        if (!interviewId || typeof interviewId !== "string") {
            throw new AppError("Invalid interview ID.", 400);
        }

        const deletedInterview = await deleteInterviewService(userId, interviewId);

        return res.status(200).json({
            success: true,
            message: "Interview deleted successfully",
            interviewId: deletedInterview.id
        });
    }
    catch (error) {
        next(error);
    }
}

export const getInterviewById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session", 401);
        }

        const { interviewId } = req.params;
        if (!interviewId || typeof interviewId !== "string") {
            throw new AppError("Invalid interview ID.", 400);
        }

        const interview = await getInterviewByIdService(userId, interviewId);

        return res.status(200).json({
            success: true,
            message: 'Interview retrieved successfully',
            interview
        });
    }
    catch (error) {
        next(error)
    }
}