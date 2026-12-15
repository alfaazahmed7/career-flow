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
        const { q, sort, order, page, limit } = req.query;

        // type checking
        const search = typeof q === 'string' ? q.trim() : '';
        const sortBy = typeof sort === 'string' ? sort : 'created_at';
        const orderBy = typeof order === 'string' &&
            order.toUpperCase() === 'ASC'
            ? 'ASC'
            : 'DESC';

        const requestedPage = typeof page === 'string'
            ? Number(page)
            : 1;

        const requestedLimit = typeof limit === 'string'
            ? Number(limit)
            : 10;

        const currentPage =
            Number.isInteger(requestedPage) && requestedPage > 0
                ? requestedPage
                : 1;

        const pageSize =
            Number.isInteger(requestedLimit) && requestedLimit > 0
                ? Math.min(requestedLimit, 100)
                : 10;

        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const applications = await getApplicationsByIdService(
            userId,
            search,
            sortBy,
            orderBy,
            currentPage,
            pageSize
        );

        return res.status(200).json({
            success: true,
            message: 'Applications retreived successfully',
            ...applications
        });
    }
    catch (error) {
        next(error);
    }
}