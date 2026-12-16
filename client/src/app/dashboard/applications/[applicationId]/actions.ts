"use server";

import { revalidatePath } from "next/cache";
import { updateApplication } from "@/services/application/application.server.service";
import { UpdateApplicationData } from "@/types/application.type";

export type UpdateApplicationActionResult = {
  success: boolean;
  message: string;
};

export async function updateApplicationAction(
  applicationId: string,
  data: UpdateApplicationData
): Promise<UpdateApplicationActionResult> {
  try {
    const response = await updateApplication(applicationId, data);
    if (!response.success) {
      return {
        success: false,
        message: response.message || "Failed to update application. Please try again.",
      };
    }

    revalidatePath("/dashboard/applications");
    revalidatePath(`/dashboard/applications/${applicationId}`);
    return {
      success: true,
      message: response.message || "Application updated successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update application. Please try again.",
    };
  }
}
