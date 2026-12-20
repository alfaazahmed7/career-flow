import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
import { uploadDocument } from '../middlewares/upload.middleware.js';
import { createDocument } from '../controllers/document.controller.js';

const router = express.Router();

router.post(
    '/documents/create',
    protect,
    uploadDocument.single('file'),
    createDocument
);

export default router;