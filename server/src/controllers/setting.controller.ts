import { NextFunction, Request, Response } from "express";
import {
    changePasswordService,
    deleteAccountService,
    getSettingsProfileService,
    updateProfileService,
} from "../services/setting.service.js";
import AppError from "../utils/AppError.js";

export const getSettingsProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const profile = await getSettingsProfileService(userId);

        return res.status(200).json({
            success: true,
            message: 'Profile retrieved successfully',
            profile: {
                name: profile.name,
                email: profile.email,
                created_at: profile.created_at,
                updated_at: profile.updated_at,
            },
        });
    }
    catch (error) {
        return next(error);
    }
};

export const updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const { name, email } = req.body as {
            name?: string;
            email?: string;
        };

        const profile = await updateProfileService(userId, { name: name ?? '', email: email ?? '' });

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully',
            profile: {
                name: profile.name,
                email: profile.email,
                created_at: profile.created_at,
                updated_at: profile.updated_at,
            },
        });
    }
    catch (error) {
        return next(error);
    }
};

export const changePassword = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const { currentPassword, newPassword } = req.body as {
            currentPassword?: string;
            newPassword?: string;
        };

        await changePasswordService(userId, {
            currentPassword: currentPassword ?? '',
            newPassword: newPassword ?? '',
        });

        return res.status(200).json({
            success: true,
            message: 'Password changed successfully',
        });
    }
    catch (error) {
        return next(error);
    }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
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
};

export const deleteAccount = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const { currentPassword } = req.body as {
            currentPassword?: string;
        };

        const deletedUser = await deleteAccountService(userId, {
            currentPassword: currentPassword ?? '',
        });

        if (deletedUser.success) {
            res.clearCookie('token', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Account deleted successfully'
        });
    }
    catch (error) {
        return next(error);
    }
};
