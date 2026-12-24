import { NextFunction, Request, Response } from "express";
import { createApplicationService, deleteApplicationService, getApplicationByIdService, getMyApplicationsService, updateApplicationService } from "../services/application.service.js";
import { ApplicationStatus, UpdateApplicationInput } from "../types/application.type.js";
import AppError from "../utils/AppError.js";

export const createApplication = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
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

export const getApplicationById = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const { applicationId } = req.params;
        if (!applicationId || typeof applicationId !== "string") {
            throw new AppError("Invalid application ID.", 400);
        }

        const application = await getApplicationByIdService(userId, applicationId);
        if (!application) {
            throw new AppError("Application not found.", 404);
        }

        return res.status(200).json({
            success: true,
            message: "Application retrieved successfully",
            application
        });
    }
    catch (error) {
        next(error);
    }
}

export const getMyApplications = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const { q, sort, order, page, limit, status } = req.query;

        // type checking
        const search = typeof q === 'string' ? q.trim() : '';
        const sortBy = typeof sort === 'string' ? sort : 'updated_at';
        const orderBy = typeof order === 'string' &&
            order.toUpperCase() === 'ASC'
            ? 'ASC'
            : 'DESC';

        const allowedStatuses = [
            'applied',
            'shortlisted',
            'rejected',
            'offered',
            'interview_scheduled',
            'interview_completed'
        ];

        if (status !== undefined &&
            (typeof status !== "string" ||
                !allowedStatuses.includes(status as ApplicationStatus))
        ) {
            throw new AppError("Invalid application status", 400);
        }

        const statusFilter = typeof status === 'string'
            ? status as ApplicationStatus
            : undefined;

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

        const applications = await getMyApplicationsService(
            userId,
            search,
            sortBy,
            orderBy,
            currentPage,
            pageSize,
            statusFilter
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

export const updateApplication = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError("Invalid session.", 401);
        }

        const applicationId = req.params.applicationId;
        if (!applicationId || typeof applicationId !== "string") {
            throw new AppError("Invalid application ID.", 400);
        }

        const data = req.body as UpdateApplicationInput;
        if (!data || typeof data !== "object" || Array.isArray(data)) {
            throw new AppError("Invalid request body.", 400);
        }

        const allowedFields = [
            "title",
            "company_name",
            "job_type",
            "workplace_type",
            "current_status",
            "url",
            "date",
        ];

        const filteredData = Object.fromEntries(
            Object.entries(data).filter(([key]) =>
                allowedFields.includes(key)
            )
        ) as UpdateApplicationInput;

        if (Object.keys(filteredData).length === 0) {
            throw new AppError("At least one valid field is required.", 400);
        }

        const updatedData = {
            ...filteredData,
            date: filteredData.date
                ? new Date(filteredData.date)
                : undefined,
        };

        const updatedApplication = await updateApplicationService(
            applicationId,
            userId,
            updatedData
        );

        if (!updatedApplication) {
            throw new AppError("Application not found.", 404);
        }
        return res.status(200).json({
            success: true,
            message: "Application updated successfully.",
            application: updatedApplication,
        });
    } catch (error) {
        next(error);
    }
};

export const deleteApplication = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const { applicationId } = req.params;
        console.log(applicationId, 'applicationId');
        if (!applicationId || typeof applicationId !== "string") {
            throw new AppError("Invalid application ID.", 400);
        }

        const application = await deleteApplicationService(userId, applicationId);

        return res.status(200).json({
            success: true,
            message: 'Application delete successfully',
            applicationId: application.id
        });
    }
    catch (error) {
        next(error);
    }
}