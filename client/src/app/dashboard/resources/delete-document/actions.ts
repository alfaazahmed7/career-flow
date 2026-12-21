"use server";

import { deleteDocument } from "@/services/document.server.service";
import { revalidatePath } from "next/cache";

export type DeleteDocumentActionResult = {
    success: boolean;
    message: string;
};

export async function deleteDocumentAction(
    documentId: string
): Promise<DeleteDocumentActionResult> {
    try {
        const response = await deleteDocument(documentId);
        if (!response.success) {
            return {
                success: false,
                message:
                    response.message || "Failed to delete document. Please try again.",
            };
        }

        revalidatePath("/dashboard/resources");
        return {
            success: true,
            message: response.message || "Document deleted successfully.",
        };
    } catch (error) {
        return {
            success: false,
            message:
                error instanceof Error
                    ? error.message
                    : "Failed to delete document. Please try again.",
        };
    }
}
