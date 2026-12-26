import express from 'express';
import { createInterview, getMyInterviews, updateInterview, deleteInterview, getInterviewById } from '../controllers/interview.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { preventDemoMutation } from '../middlewares/demo.middleware.js';

const router = express.Router();

router.post('/interviews/create', protect, preventDemoMutation, createInterview);
router.get('/interviews/my-interviews', protect, getMyInterviews);
router.get('/interviews/:interviewId', protect, getInterviewById);
router.patch('/interviews/:interviewId/edit', protect, preventDemoMutation, updateInterview);
router.delete('/interviews/:interviewId/delete', protect, preventDemoMutation, deleteInterview);

export default router;
