import { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError.js";
import jwt from 'jsonwebtoken';
import { CustomJwtPayload } from "../types/auth.type.js";
import { db } from "../config/db.js";
import { users } from "../drizzle/schema.js";
import { eq } from "drizzle-orm";

export const protect = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
            throw new AppError('Authentication required', 401);
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            throw new AppError('Token not found', 404);
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new AppError('JWT secret is not configured', 400);
        }

        const decoded = jwt.verify(token, jwtSecret) as CustomJwtPayload;
        if (!decoded.id) {
            throw new AppError('Invalid session', 401);
        }

        const user = await db.select({ id: users.id })
            .from(users)
            .where(eq(users.id, decoded.id))
            .limit(1);
        if (user.length === 0) {
            throw new AppError('Invalid session', 401);
        }

        req.user = decoded;
        return next()
    }
    catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            throw new AppError('Invalid or expired token', 401);
        }

        return next(error);
    }
}