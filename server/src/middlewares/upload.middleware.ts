import multer from "multer";
import AppError from "../utils/AppError.js";

const allowedMimeTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

export const uploadDocument = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024
    },

    fileFilter: (_req, file, callback) => {
        if (!allowedMimeTypes.includes(file.mimetype)) {
            return callback(
                new AppError("Only PDF, DOC, and DOCX files are allowed.", 400)
            );
        }

        callback(null, true);
    }
});