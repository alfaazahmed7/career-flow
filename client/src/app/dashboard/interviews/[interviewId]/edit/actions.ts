"use server";

import { updateInterview } from "@/services/interview.server.service";
import { revalidatePath } from "next/cache";
import { UpdateInterviewData, UpdateInterviewResponse } from "@/types/interview.type";

export type UpdateInterviewActionResult = {
    success: boolean;
    message: string;
};

export async function updateInterviewAction(
    interviewId: string,
    interviewData: UpdateInterviewData
): Promise<UpdateInterviewActionResult> {
    try {
        const response: UpdateInterviewResponse = await updateInterview(interviewId, interviewData);

        if (!response.success) {
            return {
                success: false,
                message: response.message || "Failed to update interview. Please try again.",
            };
        }

        revalidatePath("/dashboard/interviews");
        return {
            success: true,
            message: response.message || "Interview updated successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to update interview. Please try again.",
        };
    }
}
