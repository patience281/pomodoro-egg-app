import express from 'express';
import { createPomodoro, getUserPomodoros } from '../controllers/pomodoroController';

const router = express.Router();

router.post('/', createPomodoro);
router.get('/user/:userId', getUserPomodoros);

export default router;