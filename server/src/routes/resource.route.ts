import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
import { createResource } from '../controllers/resource.controller.js';

const router = express.Router();

router.post('/resource/create', protect, createResource);

export default router;