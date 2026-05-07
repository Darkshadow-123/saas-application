import { Router } from 'express';
import {
  getPlans,
  getMySubscription,
  updatePlan,
  cancelSubscription,
  getInvoices,
} from '../controllers/subscriptionController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/plans', getPlans);
router.use(authenticate);
router.get('/me', getMySubscription);
router.put('/plan', updatePlan);
router.post('/cancel', cancelSubscription);
router.get('/invoices', getInvoices);

export default router;
