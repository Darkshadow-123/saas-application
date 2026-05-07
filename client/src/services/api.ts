const API_BASE = '/api';

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Request failed');
  }

  return data;
}

export const auth = {
  login: (email: string, password: string) =>
    request<{ success: boolean; data: { user: any; token: string } }>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify({ email, password }) }
    ),
  register: (email: string, password: string, name: string) =>
    request<{ success: boolean; data: { user: any; token: string } }>(
      '/auth/register',
      { method: 'POST', body: JSON.stringify({ email, password, name }) }
    ),
  getMe: () =>
    request<{ success: boolean; data: any }>('/auth/me'),
};

export const projects = {
  getAll: (params?: { page?: number; limit?: number }) => {
    const query = params ? `?${new URLSearchParams(params as any)}` : '';
    return request<{
      success: boolean;
      data: any[];
      total: number;
      page: number;
      totalPages: number;
    }>(`/projects${query}`);
  },
  getById: (id: string) =>
    request<{ success: boolean; data: any }>(`/projects/${id}`),
  create: (data: { name: string; description?: string }) =>
    request<{ success: boolean; data: any }>('/projects', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<any>) =>
    request<{ success: boolean; data: any }>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    request<{ success: boolean; message: string }>(`/projects/${id}`, {
      method: 'DELETE',
    }),
  addMember: (id: string, userId: string) =>
    request<{ success: boolean; data: any }>(`/projects/${id}/members`, {
      method: 'POST',
      body: JSON.stringify({ userId }),
    }),
};

export const tasks = {
  getAll: (params?: Record<string, string>) => {
    const query = params ? `?${new URLSearchParams(params)}` : '';
    return request<{ success: boolean; data: any[] }>(`/tasks${query}`);
  },
  getById: (id: string) =>
    request<{ success: boolean; data: any }>(`/tasks/${id}`),
  create: (data: Partial<any>) =>
    request<{ success: boolean; data: any }>('/tasks', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  update: (id: string, data: Partial<any>) =>
    request<{ success: boolean; data: any }>(`/tasks/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    request<{ success: boolean; message: string }>(`/tasks/${id}`, {
      method: 'DELETE',
    }),
};

export const subscriptions = {
  getPlans: () =>
    request<{ success: boolean; data: Record<string, any> }>('/subscriptions/plans'),
  getMine: () =>
    request<{ success: boolean; data: any }>('/subscriptions/me'),
  updatePlan: (plan: string) =>
    request<{ success: boolean; data: any; message: string }>(
      '/subscriptions/plan',
      { method: 'PUT', body: JSON.stringify({ plan }) }
    ),
  cancel: () =>
    request<{ success: boolean; data: any; message: string }>(
      '/subscriptions/cancel',
      { method: 'POST' }
    ),
  getInvoices: () =>
    request<{ success: boolean; data: any[] }>('/subscriptions/invoices'),
};

export const admin = {
  getUsers: (params?: { page?: number; limit?: number }) => {
    const query = params ? `?${new URLSearchParams(params as any)}` : '';
    return request<{
      success: boolean;
      data: any[];
      total: number;
      page: number;
      totalPages: number;
    }>(`/admin/users${query}`);
  },
  getUserById: (id: string) =>
    request<{ success: boolean; data: any }>(`/admin/users/${id}`),
  updateUserRole: (id: string, role: string) =>
    request<{ success: boolean; data: any }>(`/admin/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role }),
    }),
  deleteUser: (id: string) =>
    request<{ success: boolean; message: string }>(`/admin/users/${id}`, {
      method: 'DELETE',
    }),
  getAnalytics: () =>
    request<{ success: boolean; data: any }>('/admin/analytics'),
};
