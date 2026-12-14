import express from 'express';
import { createApplication } from '../controllers/application.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/applications/create', protect, createApplication);

export default router;