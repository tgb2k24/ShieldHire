import express from 'express';
import { signup, login, registerBouncer, googleAuth } from '../controllers/authController';

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/bouncer/register', registerBouncer);
router.post('/google', googleAuth);

export default router;
