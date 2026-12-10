import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError.js";

const errorMiddleware = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (res.headersSent) {
        return next(err);
    }

    const isOperationalError = err instanceof AppError;

    const statusCode = isOperationalError
        ? err.statusCode
        : 500;

    const message = isOperationalError
        ? err.message
        : 'Internal server error';

    // loging unexpected error for debugging
    if (!isOperationalError) {
        console.log(err);
    }

    res.status(statusCode).json({
        success: false,
        message
    });
}

export default errorMiddleware;