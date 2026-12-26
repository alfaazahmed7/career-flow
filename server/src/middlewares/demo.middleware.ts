import { NextFunction, Request, Response } from 'express';
import AppError from '../utils/AppError.js';

export const preventDemoMutation = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const demoUserId = process.env.DEMO_USER_ID;
    console.log(demoUserId, req.user?.id, 'id');

    if (demoUserId && req.user?.id === demoUserId) {
        return next(
            new AppError(
                'This is a read-only demo account. Create your own account to make changes.',
                403
            )
        );
    }

    return next();
};