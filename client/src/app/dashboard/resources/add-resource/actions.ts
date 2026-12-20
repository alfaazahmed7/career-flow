"use server";

import { createResource } from "@/services/resource.server.service";
import { CreateResourceData } from "@/types/resource.type";
import { revalidatePath } from "next/cache";

export type CreateResourceActionResult = {
    success: boolean;
    message: string;
};

export async function createResourceAction(
    data: CreateResourceData
): Promise<CreateResourceActionResult> {
    try {
        const response = await createResource(data);
        if (!response.success) {
            return {
                success: false,
                message:
                    response.message || "Failed to create resource. Please try again.",
            };
        }

        revalidatePath("/dashboard/resources");
        return {
            success: true,
            message: response.message || "Resource created successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to create resource. Please try again.",
        };
    }
}
