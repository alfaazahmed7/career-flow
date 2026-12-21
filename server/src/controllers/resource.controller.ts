import { NextFunction, Request, Response } from "express";
import { createResourceService, deleteResourceService, getMyResourcesService } from "../services/resource.service.js";
import AppError from "../utils/AppError.js";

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
        return next(error);
    }
}

export const getMyResources = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const resources = await getMyResourcesService(userId);

        return res.status(200).json({
            success: true,
            message: 'Retrieve resources successfully',
            resources
        });
    }
    catch (error) {
        return next(error)
    }
}

export const deleteResource = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const resourceId = req.params.resourceId as string;
        if (!resourceId) {
            throw new AppError('Resource id is required', 400);
        }

        const resource = await deleteResourceService(userId, resourceId);

        return res.status(200).json({
            success: true,
            message: 'Resource deleted successfully',
            resourceId: resource.deletedId
        });
    }
    catch (error) {
        return next(error)
    }
}