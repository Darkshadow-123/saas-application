export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'guest';
  subscription?: Subscription;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due';
  currentPeriodStart: string;
  currentPeriodEnd: string;
  price: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  ownerId: string | { id: string; name: string; email: string };
  members: (string | { id: string; name: string; email: string })[];
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description: string;
  assignedTo: string | { id: string; name: string; email: string };
  status: 'todo' | 'in_progress' | 'review' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  periodStart: string;
  periodEnd: string;
  issuedAt: string;
  paidAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Analytics {
  totalUsers: number;
  totalProjects: number;
  totalRevenue: number;
  activeSubscriptions: number;
  planDistribution: { _id: string; count: number }[];
  recentUsers: { name: string; email: string; createdAt: string }[];
}
