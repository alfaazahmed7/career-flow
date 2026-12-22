"use server";

import { deleteInterview } from "@/services/interview.server.service";
import { revalidatePath } from "next/cache";
import { DeleteInterviewResponse } from "@/types/interview.type";

export type DeleteInterviewActionResult = {
    success: boolean;
    message: string;
};

export async function deleteInterviewAction(
    interviewId: string
): Promise<DeleteInterviewActionResult> {
    try {
        const response: DeleteInterviewResponse = await deleteInterview(interviewId);

        if (!response.success) {
            return {
                success: false,
                message: response.message || "Failed to delete interview. Please try again.",
            };
        }

        revalidatePath("/dashboard/interviews");
        return {
            success: true,
            message: response.message || "Interview deleted successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to delete interview. Please try again.",
        };
    }
}
