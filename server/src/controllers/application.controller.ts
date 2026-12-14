import { NextFunction, Request, Response } from "express";
import { createApplicationService, getApplicationsByIdService } from "../services/application.service.js";
import AppError from "../utils/AppError.js";

export const createApplication = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const application = await createApplicationService(userId, req.body);

        return res.status(201).json({
            success: true,
            message: 'Application created successfully',
            application
        });
    }
    catch (error) {
        next(error);
    }
}

export const getApplicationsById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const applications = await getApplicationsByIdService(userId);

        return res.status(200).json({
            success: true,
            message: 'Applications retreived successfully',
            applications
        });
    }
    catch (error) {
        next(error);
    }
}