"use server";

import { registerUser } from "@/services/auth.service";
import { RegisterUserData } from "@/types/auth.type";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export type registerUserActionResult = {
    success: boolean;
    message: string;
};

export async function registerUserAction(
    data: RegisterUserData
): Promise<registerUserActionResult> {
    try {
        const response = await registerUser(data);
        console.log(response, 'response');
        if (!response.success) {
            return {
                success: false,
                message: response.message || "Registrater user failed",
            };
        }

        const cookieStore = await cookies();

        cookieStore.set('token', response.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 7 * 24 * 60 * 60
        });

        revalidatePath("sign-in");
        return {
            success: true,
            message: response.message || "User created successfully",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Register user failed",
        };
    }
}
