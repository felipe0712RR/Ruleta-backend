import express from 'express';
import { createUser, getAllUsers } from '../controller/user.controller.mjs';

const router = express.Router();

router.post('/api/users', createUser);
router.get('/api/users', getAllUsers)



export default router;