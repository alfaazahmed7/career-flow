import express from 'express';
import { createResource, deleteResource, getMyResources } from '../controllers/resource.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post('/resources/create', protect, createResource);
router.get('/resources/my-resources', protect, getMyResources);
router.delete('/resources/:resourceId', protect, deleteResource);

export default router;