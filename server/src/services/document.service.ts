import { randomUUID } from "crypto";
import { CreateDocumentData } from "../types/document.type.js";
import path from "path";
import { supabase } from "../config/supabase.js";
import AppError from "../utils/AppError.js";
import { db } from "../config/db.js";
import { documents } from "../drizzle/schema.js";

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