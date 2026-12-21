"use server";

import { deleteResource } from "@/services/resource.server.service";
import { revalidatePath } from "next/cache";

export type DeleteResourceActionResult = {
    success: boolean;
    message: string;
};

export async function deleteResourceAction(
    resourceId: string
): Promise<DeleteResourceActionResult> {
    try {
        const response = await deleteResource(resourceId);
        if (!response.success) {
            return {
                success: false,
                message:
                    response.message || "Failed to delete resource. Please try again.",
            };
        }

        revalidatePath("/dashboard/resources");
        return {
            success: true,
            message: response.message || "Resource deleted successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to delete resource. Please try again.",
        };
    }
}
