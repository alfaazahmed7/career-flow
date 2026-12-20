import express from 'express';
import { protect } from '../middlewares/auth.middleware.js';
import { createResource, getMyResources } from '../controllers/resource.controller.js';

const router = express.Router();

router.post('/resources/create', protect, createResource);
router.get('/resources/my-resources', protect, getMyResources);

export default router;