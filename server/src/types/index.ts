export interface TokenPayload {
  userId: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
}

export interface PaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: TokenPayload;
    }
  }
}
