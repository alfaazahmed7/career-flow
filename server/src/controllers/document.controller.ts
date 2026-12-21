import { Request, Response, NextFunction } from "express";
import AppError from "../utils/AppError.js";
import { createDocumentService, deleteDocumentService, getMyDocumentsService } from "../services/document.service.js";

const allowedDocumentTypes = [
    "resume",
    "cover_letter",
    "certificate",
    "portfolio",
    "other"
] as const;

export const createDocument = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const { name, type } = req.body
        if (!name?.trim()) {
            throw new AppError('Document name is required', 400);
        }

        if (!allowedDocumentTypes.includes(type)) {
            throw new AppError('Invalid document type', 400);
        }

        if (!req.file) {
            throw new AppError('Please upload a document', 400);
        }

        const document = await createDocumentService({
            userId,
            name: name.trim(),
            type,
            file: req.file
        });

        return res.status(201).json({
            success: true,
            message: 'Document uploaded successfully',
            document
        });
    }
    catch (error) {
        next(error);
    }
}

export const getMyDocuments = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const myDocuments = await getMyDocumentsService(userId);

        return res.status(200).json({
            success: true,
            message: 'Documents retrieved successfully',
            documents: myDocuments
        });
    }
    catch (error) {
        return next(error);
    }
}

export const deleteDocument = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            throw new AppError('Invalid session', 401);
        }

        const documentId = req.params.documentId as string;
        if (!documentId) {
            throw new AppError('Document id is required', 400)
        }

        const document = await deleteDocumentService(userId, documentId);

        return res.status(200).json({
            success: true,
            message: 'Document deleted successfully',
            documentId: document.deletedId
        });
    }
    catch (error) {
        return next(error)
    }
}