import { randomUUID } from "crypto";
import { CreateDocumentData } from "../types/document.type.js";
import path from "path";
import { supabase } from "../config/supabase.js";
import AppError from "../utils/AppError.js";
import { db } from "../config/db.js";
import { documents } from "../drizzle/schema.js";
import { and, desc, eq } from "drizzle-orm";

export const createDocumentService = async (
    documentData: CreateDocumentData
) => {
    const bucketName = process.env.SUPABASE_BUCKET_NAME as string;
    const documentId = randomUUID();
    const extension = path.extname(documentData.file.originalname).toLowerCase();
    const filePath = `${documentData.userId}/${documentId}${extension}`;

    // upload file to supabase
    const uploadResult = await supabase.storage
        .from(bucketName)
        .upload(filePath, documentData.file.buffer, {
            contentType: documentData.file.mimetype,
            upsert: false
        });

    if (uploadResult.error) {
        throw new AppError(uploadResult.error.message, 400);
    }

    // save document metadata in neon
    const result = await db
        .insert(documents)
        .values({
            id: documentId,
            user_id: documentData.userId,
            name: documentData.name,
            type: documentData.type,
            file_path: filePath,
            original_file_name: documentData.file.originalname,
            mime_type: documentData.file.mimetype,
            file_size: documentData.file.size
        })
        .returning();

    const document = result[0];
    return document;
}

export const getMyDocumentsService = async (userId: string) => {
    const myDocuments = await db
        .select()
        .from(documents)
        .where(eq(documents.user_id, userId))
        .orderBy(desc(documents.created_at));

    const bucketName = process.env.SUPABASE_BUCKET_NAME as string;

    const documentWithUrls = await Promise.all(
        myDocuments.map(async (document) => {
            const { data, error } = await supabase.storage
                .from(bucketName)
                .createSignedUrl(document.file_path, 60 * 10); // 60 * 10 means the signed URL expires after 10 minutes.

            if (error) {
                throw new AppError(`Failed to generate document URL: ${error.message}`, 400);
            }

            return {
                ...document,
                file_url: data.signedUrl
            }
        })
    );

    return documentWithUrls;
}

export const deleteDocumentService = async (
    userId: string,
    documentId: string
) => {
    const [document] = await db.select()
        .from(documents)
        .where(
            and(
                eq(documents.id, documentId),
                eq(documents.user_id, userId)
            )
        ).limit(1);

    if (!document) {
        throw new AppError('Document not found', 404);
    }

    const bucketName = process.env.SUPABASE_BUCKET_NAME as string;

    // remove the actual file from supabase
    const { error: storageError } = await supabase.storage
        .from(bucketName)
        .remove([document.file_path]);

    if (storageError) {
        throw new AppError(`Failed to delete document from storage: ${storageError.message}`, 400);
    }

    // remove document metadata from neon
    const [deletedDocument] = await db.delete(documents)
        .where(
            and(
                eq(documents.id, documentId),
                eq(documents.user_id, userId)
            )
        ).returning({ deletedId: documents.id });

    return deletedDocument;
}