import express from 'express';
import { addAnimal, getUserAnimals } from '../controllers/nestController';

const router = express.Router();

router.post('/', addAnimal);
router.get('/user/:userId', getUserAnimals);

export default router;