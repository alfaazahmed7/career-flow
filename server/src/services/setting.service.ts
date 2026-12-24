import bcrypt from 'bcrypt';
import { eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { supabase } from "../config/supabase.js";
import { users, documents } from "../drizzle/schema.js";
import AppError from "../utils/AppError.js";
import {
    ChangePasswordData,
    DeleteAccountData,
    SettingsProfile,
    UpdateProfileData,
} from "../types/setting.type.js";

const bucketName = process.env.SUPABASE_BUCKET_NAME as string;

function validateEmailFormat(email: string): void {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        throw new AppError('Please enter a valid email address.', 400);
    }
}

function validateNewPassword(password: string): void {
    if (!password) {
        throw new AppError('New password is required.', 400);
    }
    if (password.length < 8) {
        throw new AppError('New password must be at least 8 characters.', 400);
    }
    if (password.length > 64) {
        throw new AppError('New password must be 64 characters or less.', 400);
    }
    if (password.includes(' ')) {
        throw new AppError('New password cannot contain spaces.', 400);
    }
    if (!/[a-z]/.test(password)) {
        throw new AppError('New password must include a lowercase letter.', 400);
    }
    if (!/[A-Z]/.test(password)) {
        throw new AppError('New password must include an uppercase letter.', 400);
    }
    if (!/[0-9]/.test(password)) {
        throw new AppError('New password must include a number.', 400);
    }
    if (!/[^a-zA-Z0-9]/.test(password)) {
        throw new AppError('New password must include a special character.', 400);
    }
}

export const getSettingsProfileService = async (userId: string): Promise<SettingsProfile> => {
    const result = await db.select({
        id: users.id,
        name: users.name,
        email: users.email,
        created_at: users.created_at,
        updated_at: users.updated_at,
    })
        .from(users)
        .where(eq(users.id, userId));

    if (result.length === 0) {
        throw new AppError('User not found', 404);
    }

    const profile = result[0];
    return {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        created_at: profile.created_at.toISOString(),
        updated_at: profile.updated_at.toISOString(),
    };
};

export const updateProfileService = async (userId: string, data: UpdateProfileData): Promise<SettingsProfile> => {
    const name = data.name.trim();
    const email = data.email.trim().toLowerCase();

    if (!name) {
        throw new AppError('Full name is required.', 400);
    }
    if (name.length > 255) {
        throw new AppError('Full name must be 255 characters or less.', 400);
    }
    if (!email) {
        throw new AppError('Email address is required.', 400);
    }
    validateEmailFormat(email);

    const existing = await db.select({
        id: users.id,
        email: users.email,
    })
        .from(users)
        .where(eq(users.email, email));

    if (existing.length > 0 && existing[0].id !== userId) {
        throw new AppError('Email already in use by another account.', 409);
    }

    try {
        const updated = await db.update(users)
            .set({
                name,
                email,
                updated_at: new Date(),
            })
            .where(eq(users.id, userId))
            .returning({
                id: users.id,
                name: users.name,
                email: users.email,
                created_at: users.created_at,
                updated_at: users.updated_at,
            });

        if (updated.length === 0) {
            throw new AppError('User not found', 404);
        }

        const saved = updated[0];
        return {
            id: saved.id,
            name: saved.name,
            email: saved.email,
            created_at: saved.created_at.toISOString(),
            updated_at: saved.updated_at.toISOString(),
        };
    } catch (error) {
        if (error instanceof AppError) {
            throw error;
        }

        const drizzleError = error as { code?: string };
        if (drizzleError.code === '23505') {
            throw new AppError('Email already in use by another account.', 409);
        }

        throw error;
    }
};

export const changePasswordService = async (userId: string, data: ChangePasswordData): Promise<void> => {
    const { currentPassword, newPassword } = data;

    if (!currentPassword) {
        throw new AppError('Current password is required.', 400);
    }

    validateNewPassword(newPassword);

    const result = await db.select({
        password: users.password,
    })
        .from(users)
        .where(eq(users.id, userId));

    if (result.length === 0) {
        throw new AppError('User not found', 404);
    }

    const isValidPassword = await bcrypt.compare(currentPassword, result[0].password);
    if (!isValidPassword) {
        throw new AppError('Current password is incorrect.', 401);
    }

    if (currentPassword === newPassword) {
        throw new AppError('New password must be different from your current password.', 400);
    }

    const hashPassword = await bcrypt.hash(newPassword, 10);

    await db.update(users)
        .set({
            password: hashPassword,
            updated_at: new Date(),
        })
        .where(eq(users.id, userId));
};

export const deleteAccountService = async (userId: string, data: DeleteAccountData) => {
    const { currentPassword } = data;

    if (!currentPassword) {
        throw new AppError('Current password is required.', 400);
    }

    const result = await db.select({
        password: users.password,
    })
        .from(users)
        .where(eq(users.id, userId));

    if (result.length === 0) {
        throw new AppError('User not found', 404);
    }

    const isValidPassword = await bcrypt.compare(currentPassword, result[0].password);
    if (!isValidPassword) {
        throw new AppError('Current password is incorrect.', 401);
    }

    const userDocuments = await db.select({
        file_path: documents.file_path,
    })
        .from(documents)
        .where(eq(documents.user_id, userId));

    for (const document of userDocuments) {
        const { error } = await supabase.storage
            .from(bucketName)
            .remove([document.file_path]);

        if (error) {
            throw new AppError(`Failed to delete files from storage: ${error.message}`, 500);
        }
    }

    const deleted = await db.delete(users)
        .where(eq(users.id, userId))
        .returning({ id: users.id });

    if (deleted.length === 0) {
        throw new AppError('Failed to delete account. Please try again.', 500);
    }

    return {
        success: true,
        deleted
    };
};
