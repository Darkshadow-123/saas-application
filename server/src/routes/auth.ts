import { Router } from 'express';
import { register, login, getMe } from '../controllers/authController';
import { authenticate } from '../middleware/auth';
import { validate } from '../middleware/validation';

const router = Router();

router.post(
  '/register',
  validate({
    email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    password: { required: true, minLength: 8 },
    name: { required: true, minLength: 2 },
  }),
  register
);
router.post(
  '/login',
  validate({
    email: { required: true },
    password: { required: true },
  }),
  login
);
router.get('/me', authenticate, getMe);

export default router;
