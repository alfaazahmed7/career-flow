import bcrypt from 'bcrypt';
import { eq } from "drizzle-orm";
import { db } from "../config/db.js";
import { users } from "../drizzle/schema.js";
import { LoginServiceData, RegistrationServiceData } from "../types/auth.type.js";
import AppError from "../utils/AppError.js";

export const registerUserService = async (userData: RegistrationServiceData) => {
    const { name, email, password } = userData;

    if (!name || !email || !password) {
        throw new AppError('All fields are required', 400);
    }

    const existingUser = await db.select()
        .from(users)
        .where(eq(users.email, email));
    if (existingUser.length > 0) {
        throw new AppError('User already exist', 409);
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const result = await db.insert(users)
        .values({
            name,
            email,
            password: hashPassword
        })
        .returning({
            id: users.id,
            name: users.name,
            email: users.email
        });

    const newUser = result[0];
    return newUser;
}

export const loginUserService = async (userData: LoginServiceData) => {
    const { email, password } = userData;

    if (!email || !password) {
        throw new AppError('All fields are required', 400);
    }

    const result = await db.select()
        .from(users)
        .where(eq(users.email, email))
    if (result.length === 0) {
        throw new AppError('User not found', 404);
    }

    const user = result[0];

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
        throw new AppError('Invalid email or passwork', 401);
    }

    return user;
}

export const getMeService = async (userId: string) => {
    const result = await db.select()
        .from(users)
        .where(eq(users.id, userId));
    if (result.length === 0) {
        throw new AppError('User not found', 404);
    }

    const user = result[0];
    return user;
}