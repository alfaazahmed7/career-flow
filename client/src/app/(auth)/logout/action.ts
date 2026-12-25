"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export type logoutUserActionResult = {
    success: boolean;
    message: string;
};

export async function logoutUserAction(): Promise<logoutUserActionResult> {
    try {
        const cookieStore = await cookies();
        cookieStore.delete('token');

        revalidatePath("/");
        return {
            success: true,
            message: "User logout successfully",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Logotu user failed",
        };
    }
}