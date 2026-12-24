import express from 'express';
import {
    changePassword,
    deleteAccount,
    getSettingsProfile,
    logout,
    updateProfile,
} from '../controllers/setting.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/setting/profile', protect, getSettingsProfile);
router.patch('/setting/profile', protect, updateProfile);
router.patch('/setting/password', protect, changePassword);
router.post('/setting/logout', protect, logout);
router.delete('/setting/account', protect, deleteAccount);

export default router;
