import express from 'express';
import {
    changePassword,
    deleteAccount,
    getSettingsProfile,
    logout,
    updateProfile,
} from '../controllers/setting.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { preventDemoMutation } from '../middlewares/demo.middleware.js';

const router = express.Router();

router.get('/setting/profile', protect, getSettingsProfile);
router.patch('/setting/profile', protect, preventDemoMutation, updateProfile);
router.patch('/setting/password', protect, preventDemoMutation, changePassword);
router.post('/setting/logout', protect, logout);
router.delete('/setting/account', protect, preventDemoMutation, deleteAccount);

export default router;
