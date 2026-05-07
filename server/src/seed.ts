import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User';
import Subscription from './models/Subscription';
import Project from './models/Project';
import Task from './models/Task';
import Invoice from './models/Invoice';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/saas-app';

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    User.deleteMany({}),
    Subscription.deleteMany({}),
    Project.deleteMany({}),
    Task.deleteMany({}),
    Invoice.deleteMany({}),
  ]);

  const adminUser = await User.create({
    email: 'admin@saas.com',
    password: 'adminpassword',
    name: 'Admin User',
    role: 'admin',
  });

  const regularUser = await User.create({
    email: 'user@saas.com',
    password: 'userpassword',
    name: 'Regular User',
    role: 'user',
  });

  const guestUser = await User.create({
    email: 'guest@saas.com',
    password: 'guestpassword',
    name: 'Guest User',
    role: 'guest',
  });

  const adminSub = await Subscription.create({
    userId: adminUser._id,
    plan: 'enterprise',
    status: 'active',
    price: 99,
  });

  const userSub = await Subscription.create({
    userId: regularUser._id,
    plan: 'pro',
    status: 'active',
    price: 29,
  });

  const guestSub = await Subscription.create({
    userId: guestUser._id,
    plan: 'free',
    status: 'active',
    price: 0,
  });

  adminUser.subscription = adminSub._id;
  regularUser.subscription = userSub._id;
  guestUser.subscription = guestSub._id;
  await Promise.all([adminUser.save(), regularUser.save(), guestUser.save()]);

  const project1 = await Project.create({
    name: 'SaaS Platform',
    description: 'Building the main SaaS application',
    ownerId: adminUser._id,
    members: [adminUser._id, regularUser._id],
    status: 'active',
  });

  const project2 = await Project.create({
    name: 'Mobile App',
    description: 'React Native mobile companion',
    ownerId: regularUser._id,
    members: [regularUser._id],
    status: 'active',
  });

  await Task.create([
    {
      projectId: project1._id,
      title: 'Set up CI/CD pipeline',
      description: 'Configure GitHub Actions for automated deployment',
      assignedTo: adminUser._id,
      status: 'done',
      priority: 'high',
    },
    {
      projectId: project1._id,
      title: 'Implement payment gateway',
      description: 'Integrate Stripe for subscription payments',
      assignedTo: regularUser._id,
      status: 'in_progress',
      priority: 'high',
    },
    {
      projectId: project1._id,
      title: 'Design landing page',
      description: 'Create marketing landing page with pricing',
      assignedTo: adminUser._id,
      status: 'todo',
      priority: 'medium',
    },
    {
      projectId: project2._id,
      title: 'User authentication screen',
      description: 'Login and registration screens',
      assignedTo: regularUser._id,
      status: 'in_progress',
      priority: 'urgent',
    },
  ]);

  await Invoice.create([
    {
      userId: adminUser._id,
      subscriptionId: adminSub._id,
      amount: 99,
      status: 'paid',
      periodStart: new Date('2024-01-01'),
      periodEnd: new Date('2024-01-31'),
      paidAt: new Date('2024-01-01'),
    },
    {
      userId: regularUser._id,
      subscriptionId: userSub._id,
      amount: 29,
      status: 'paid',
      periodStart: new Date('2024-01-01'),
      periodEnd: new Date('2024-01-31'),
      paidAt: new Date('2024-01-01'),
    },
  ]);

  console.log('Seed data created successfully');
  console.log('Admin login: admin@saas.com / adminpassword');
  console.log('User login: user@saas.com / userpassword');
  console.log('Guest login: guest@saas.com / guestpassword');

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
