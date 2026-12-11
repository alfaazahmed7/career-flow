import { NextFunction, Request, Response } from "express";
import { getMeService, loginUserService, registerUserService } from "../services/auth.service.js";
import jwt from 'jsonwebtoken';
import AppError from "../utils/AppError.js";

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const newUser = await registerUserService(req.body);

        const token = jwt.sign(
            {
                id: newUser.id,
                email: newUser.email
            },
            process.env.JWT_SECRET as string,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user: {
                name: newUser.name,
                email: newUser.email
            }
        });
    }
    catch (error) {
        return next(error);
    }
}

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await loginUserService(req.body);

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET as string,
            { expiresIn: '7d' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: 'Login successfully',
            user: {
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
        return next(error);
    }
}

export const logoutUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict'
        });

        return res.status(200).json({
            success: true,
            message: 'Logout successfully'
        });
    }
    catch (error) {
        return next(error);
    }
}

export const getMe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const user = await getMeService(userId);

        return res.status(200).json({
            success: true,
            message: 'User retreive successfully',
            user: {
                name: user.name,
                email: user.email
            }
        });
    }
    catch (error) {
        return next(error);
    }
}