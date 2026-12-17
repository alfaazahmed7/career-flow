"use server";

import { revalidatePath } from "next/cache";
import { deleteApplication } from "@/services/application/application.server.service";

export type DeleteApplicationActionResult = {
  success: boolean;
  message: string;
};

export async function deleteApplicationAction(
  applicationId: string
): Promise<DeleteApplicationActionResult> {
  try {
    const response = await deleteApplication(applicationId);
    console.log(response, 'response');
    if (!response.success) {
      return {
        success: false,
        message: response.message || "Failed to delete application. Please try again.",
      };
    }

    revalidatePath("/dashboard/applications");
    return {
      success: true,
      message: response.message || "Application deleted successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete application. Please try again.",
    };
  }
}
