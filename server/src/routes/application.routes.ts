import express from 'express';
import { createApplication, getApplicationById, getMyApplications, updateApplication } from '../controllers/application.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/applications/create', protect, createApplication);
router.get('/applications/my-applications', protect, getMyApplications);
router.get('/applications/:applicationId', protect, getApplicationById);
router.patch('/applications/:applicationId/edit', protect, updateApplication);

export default router;