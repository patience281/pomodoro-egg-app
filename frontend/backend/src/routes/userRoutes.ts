import express from 'express';
import { getUser, createUser, updateUser } from '../controllers/userController';

const router = express.Router();

router.get('/:id', getUser);
router.post('/', createUser);
router.put('/:id', updateUser);

export default router;