import express from 'express';
import { addAchievement, getUserAchievements } from '../controllers/achievementController';

const router = express.Router();

router.post('/', addAchievement);
router.get('/user/:userId', getUserAchievements);

export default router;