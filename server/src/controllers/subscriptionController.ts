import { Request, Response } from 'express';
import Subscription from '../models/Subscription';
import Invoice from '../models/Invoice';

const PLANS: Record<string, { price: number; features: string[] }> = {
  free: { price: 0, features: ['Up to 3 projects', '5 members per project'] },
  pro: { price: 29, features: ['Unlimited projects', '50 members per project', 'Priority support', 'Advanced analytics'] },
  enterprise: { price: 99, features: ['Unlimited everything', 'Unlimited members', 'Dedicated support', 'Custom integrations', 'SLA guarantee'] },
};

export const getPlans = (_req: Request, res: Response): void => {
  res.json({ success: true, data: PLANS });
};

export const getMySubscription = async (req: Request, res: Response): Promise<void> => {
  try {
    const subscription = await Subscription.findOne({ userId: req.user!.userId });
    if (!subscription) {
      res.status(404).json({ success: false, error: 'No subscription found' });
      return;
    }
    res.json({ success: true, data: subscription });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch subscription' });
  }
};

export const updatePlan = async (req: Request, res: Response): Promise<void> => {
  try {
    const { plan } = req.body;
    if (!PLANS[plan]) {
      res.status(400).json({ success: false, error: 'Invalid plan' });
      return;
    }

    let subscription = await Subscription.findOne({ userId: req.user!.userId });
    if (!subscription) {
      subscription = await Subscription.create({
        userId: req.user!.userId,
        plan,
        status: 'active',
        price: PLANS[plan].price,
      });
    } else {
      subscription.plan = plan;
      subscription.price = PLANS[plan].price;
      subscription.currentPeriodStart = new Date();
      subscription.currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
      subscription.status = 'active';
      await subscription.save();
    }

    if (plan !== 'free') {
      await Invoice.create({
        userId: req.user!.userId,
        subscriptionId: subscription._id,
        amount: PLANS[plan].price,
        status: 'paid',
        periodStart: subscription.currentPeriodStart,
        periodEnd: subscription.currentPeriodEnd,
        paidAt: new Date(),
      });
    }

    res.json({ success: true, data: subscription, message: `Upgraded to ${plan} plan` });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to update plan' });
  }
};

export const cancelSubscription = async (req: Request, res: Response): Promise<void> => {
  try {
    const subscription = await Subscription.findOne({ userId: req.user!.userId });
    if (!subscription) {
      res.status(404).json({ success: false, error: 'No subscription found' });
      return;
    }

    subscription.status = 'canceled';
    await subscription.save();

    res.json({ success: true, data: subscription, message: 'Subscription canceled' });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to cancel subscription' });
  }
};

export const getInvoices = async (req: Request, res: Response): Promise<void> => {
  try {
    const invoices = await Invoice.find({ userId: req.user!.userId })
      .sort({ issuedAt: -1 });

    res.json({ success: true, data: invoices });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch invoices' });
  }
};
