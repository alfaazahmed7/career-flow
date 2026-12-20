"use server";

import { createDocument } from "@/services/document.server.service";
import { CreateDocumentData } from "@/types/document.type";
import { revalidatePath } from "next/cache";

export type CreateDocumentActionResult = {
    success: boolean;
    message: string;
};

const allowedDocumentTypes = [
    "resume",
    "cover_letter",
    "certificate",
    "portfolio",
    "other",
];

export async function createDocumentAction(
    formData: FormData
): Promise<CreateDocumentActionResult> {
    try {
        const name = formData.get("name") as string;
        const type = formData.get("type") as string;
        const file = formData.get("file") as File;

        if (!name?.trim()) {
            return {
                success: false,
                message: "Document name is required.",
            };
        }

        if (!type || !allowedDocumentTypes.includes(type)) {
            return {
                success: false,
                message: "Please select a valid document type.",
            };
        }

        if (!(file instanceof File) || file.size === 0) {
            return {
                success: false,
                message: "Please upload a document.",
            };
        }

        const response = await createDocument({
            name: name.trim(),
            type: type as CreateDocumentData["type"],
            file,
        });

        if (!response.success) {
            return {
                success: false,
                message:
                    response.message ||
                    "Failed to create document. Please try again.",
            };
        }

        revalidatePath("/dashboard/resources");
        return {
            success: true,
            message: response.message || "Document created successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to create document. Please try again.",
        };
    }
}
