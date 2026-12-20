import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError.js";
import { createResourceService } from "../services/resource.service.js";

export const createResource = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { name, url } = req.body;
        if (!name || !url) {
            throw new AppError('Name and URL fields are required', 400);
        }

        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const resource = await createResourceService(req.body, userId);

        return res.status(201).json({
            success: true,
            message: 'Resouce created successfully',
            resource
        });
    }
    catch (error) {
        next(error);
    }
}