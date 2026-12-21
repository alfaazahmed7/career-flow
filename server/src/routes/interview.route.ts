import express from 'express';
import { createInterview } from '../controllers/interview.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/interviews/create', protect, createInterview);

export default router;
