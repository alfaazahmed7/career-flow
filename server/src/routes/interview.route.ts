import express from 'express';
import { createInterview, getMyInterviews } from '../controllers/interview.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/interviews/create', protect, createInterview);
router.get('/interviews/my-interviews', protect, getMyInterviews);

export default router;
