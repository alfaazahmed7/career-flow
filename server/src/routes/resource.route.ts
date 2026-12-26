import express from 'express';
import { createResource, deleteResource, getMyResources } from '../controllers/resource.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { preventDemoMutation } from '../middlewares/demo.middleware.js';

const router = express.Router();

router.post('/resources/create', protect, preventDemoMutation, createResource);
router.get('/resources/my-resources', protect, getMyResources);
router.delete('/resources/:resourceId', protect, preventDemoMutation, deleteResource);

export default router;