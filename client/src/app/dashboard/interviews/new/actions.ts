"use server";

import { createInterview } from "@/services/interview.server.service";
import { CreateInterviewData } from "@/types/interview.type";
import { revalidatePath } from "next/cache";

export type CreateInterviewActionResult = {
    success: boolean;
    message: string;
};

export async function createInterviewAction(
    data: CreateInterviewData
): Promise<CreateInterviewActionResult> {
    try {
        const response = await createInterview(data);
        if (!response.success) {
            return {
                success: false,
                message: response.message || "Failed to create interview. Please try again.",
            };
        }

        revalidatePath("/dashboard/interviews");
        return {
            success: true,
            message: response.message || "Interview created successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to create interview. Please try again.",
        };
    }
}