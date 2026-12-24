"use server";

import { changePassword, deleteAccount, logoutUser, updateProfile } from "@/services/setting.server.service";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type {
    ChangePasswordData,
    DeleteAccountData,
    SettingsProfile,
    UpdateProfileData,
} from "@/types/setting.type";

export type UpdateProfileActionResult = {
    success: boolean;
    message: string;
    profile?: SettingsProfile;
};

export type SettingsActionResult = {
    success: boolean;
    message: string;
};

export async function updateProfileAction(
    data: UpdateProfileData
): Promise<UpdateProfileActionResult> {
    try {
        const response = await updateProfile(data);

        if (!response.success) {
            return {
                success: false,
                message: response.message || "Failed to update profile.",
            };
        }

        revalidatePath("/dashboard/settings");

        return {
            success: true,
            message: response.message || "Profile updated successfully.",
            profile: response.profile,
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to update profile. Please try again.",
        };
    }
}

export async function changePasswordAction(
    data: ChangePasswordData
): Promise<SettingsActionResult> {
    try {
        const response = await changePassword(data);

        if (!response.success) {
            return {
                success: false,
                message: response.message || "Failed to change password.",
            };
        }

        return {
            success: true,
            message: response.message || "Password changed successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to change password. Please try again.",
        };
    }
}

export async function logoutAction(): Promise<SettingsActionResult> {
    try {
        const response = await logoutUser();
        if (!response.success) {
            return {
                success: false,
                message: response.message || "Logout failed",
            };
        }

        const cookieStore = await cookies();
        cookieStore.delete('token');

        return {
            success: true,
            message: response.message || "Logout successful.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Logout failed",
        };
    }
}

export async function deleteAccountAction(
    data: DeleteAccountData
): Promise<SettingsActionResult> {
    try {
        const response = await deleteAccount(data);

        if (!response.success) {
            return {
                success: false,
                message: response.message || "Failed to delete account.",
            };
        }

        const cookieStore = await cookies();
        cookieStore.delete('token');

        return {
            success: true,
            message: response.message || 'Account deletion successful'
        }
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Account deletion failed",
        };
    }
}
