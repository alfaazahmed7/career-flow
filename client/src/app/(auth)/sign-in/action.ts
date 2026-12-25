"use server";

import { loginUser } from "@/services/auth.service";
import { LoginUserData } from "@/types/auth.type";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export type loginUserActionResult = {
    success: boolean;
    message: string;
};

export async function loginUserAction(
    data: LoginUserData
): Promise<loginUserActionResult> {
    try {
        const response = await loginUser(data);
        console.log(response, 'response');
        if (!response.success) {
            return {
                success: false,
                message: response.message || "Login user failed",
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

        revalidatePath("/");
        return {
            success: true,
            message: response.message || "User login successfully",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Login user failed",
        };
    }
}
