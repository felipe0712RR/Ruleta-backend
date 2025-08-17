import express from 'express';
import { createUsers, getAllUsers } from '../controllers/user.controller.mjs';

const router = express.Router();

router.post('/api/users', createUsers);
router.get('/api/users', getAllUsers)



export default router;