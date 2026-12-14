"use server";

import { revalidatePath } from "next/cache";
import { createApplication } from "@/services/application/application.server.service";
import { CreateApplicationData } from "@/types/application.type";

export type CreateApplicationActionResult = {
  success: boolean;
  message: string;
};

export async function createApplicationAction(
  data: CreateApplicationData
): Promise<CreateApplicationActionResult> {
  try {
    const response = await createApplication(data);
    if (!response.success) {
      return {
        success: false,
        message: response.message || "Failed to create application. Please try again.",
      };
    }

    revalidatePath("/dashboard/applications");
    return {
      success: true,
      message: response.message || "Application created successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create application. Please try again.",
    };
  }
}
