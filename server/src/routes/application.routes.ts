import express from 'express';
import { createApplication, getApplicationsById } from '../controllers/application.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/applications/create', protect, createApplication);
router.get('/applications/my-applications', protect, getApplicationsById);

export default router;