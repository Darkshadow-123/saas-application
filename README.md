# SaaS Application - Full Stack Project

A complete Software-as-a-Service (SaaS) application with project management, subscription billing, team collaboration, and admin dashboard.

## Features

- **User Authentication** - Register, login, and role-based access (admin, user, guest)
- **Project Management** - Create, edit, and manage projects with Kanban-style task boards
- **Task Tracking** - Organize tasks with drag-and-drop status management (To Do, In Progress, Review, Done)
- **Subscription Plans** - Free, Pro ($29/mo), Enterprise ($99/mo) with simulated payment processing
- **Billing History** - View invoices and payment history
- **Admin Dashboard** - User management, role assignment, analytics, and revenue tracking
- **Real-Time Updates** - WebSocket integration for live project changes
- **Responsive Design** - Works on desktop, tablet, and mobile

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, React Router v6, Vite |
| Backend | Node.js, Express, TypeScript, Socket.io |
| Database | MongoDB with Mongoose ODM |
| Auth | JWT (JSON Web Tokens) with bcrypt password hashing |
| Containerization | Docker & Docker Compose |
| CI/CD | GitHub Actions |
| Web Server | Nginx (production) |

## Database Schema

### Collections & Relationships

```
User ──1:1──> Subscription
User ──1:N──> Project (as owner)
User ──N:M──> Project (as member)
Project ──1:N──> Task
Subscription ──1:N──> Invoice
```

### Data Models

**User**: email, password (hashed), name, role (admin/user/guest), subscription ref
**Subscription**: userId, plan (free/pro/enterprise), status, period dates, price
**Project**: name, description, ownerId, members[], status (active/completed/archived)
**Task**: projectId, title, description, assignedTo, status (todo/in_progress/review/done), priority, dueDate
**Invoice**: userId, subscriptionId, amount, status (paid/pending/failed), period dates

## Project Structure

```
saas-application/
├── client/                    # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/        # Header, Loading, ProtectedRoute
│   │   │   ├── dashboard/     # ProjectCard, TaskBoard
│   │   │   └── admin/         # UserTable
│   │   ├── pages/
│   │   │   ├── Home/
│   │   │   ├── Login/
│   │   │   ├── Register/
│   │   │   ├── Dashboard/
│   │   │   ├── Projects/
│   │   │   ├── Billing/
│   │   │   └── Admin/
│   │   ├── services/          # API client & Socket service
│   │   ├── types/             # TypeScript interfaces
│   │   ├── utils/             # Auth context
│   │   ├── App.tsx            # Router configuration
│   │   └── main.tsx           # Entry point
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
├── server/                    # Node.js + Express Backend
│   ├── src/
│   │   ├── models/            # Mongoose schemas (User, Project, Task, Subscription, Invoice)
│   │   ├── controllers/       # Route handlers (auth, project, task, subscription, admin)
│   │   ├── routes/            # Express routes
│   │   ├── middleware/        # Auth JWT, validation, error handler
│   │   └── index.ts           # Server entry point with Socket.io
│   ├── tsconfig.json
│   └── package.json
├── shared/                    # Shared TypeScript types (reference)
├── docker-compose.yml         # Multi-container orchestration
├── Dockerfile                 # Production build
├── nginx.conf                 # Nginx reverse proxy config
└── .github/workflows/         # CI/CD pipeline
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB 7+ (or Docker)
- npm or yarn

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd saas-application
   ```

2. **Install dependencies**
   ```bash
   # Server
   cd server && npm install

   # Client
   cd ../client && npm install
   ```

3. **Set up environment variables**

   Server `.env` (already provided for development):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/saas-app
   JWT_SECRET=saas-jwt-secret-change-in-production
   CLIENT_URL=http://localhost:3000
   ```

4. **Start MongoDB** (if not using Docker)
   ```bash
   mongod
   ```

5. **Run development servers**
   ```bash
   # Terminal 1 - Server
   cd server && npm run dev

   # Terminal 2 - Client
   cd client && npm run dev
   ```

6. **Open the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:5000/api

### Docker Deployment

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build

# Stop all services
docker-compose down

# View logs
docker-compose logs -f
```

### Testing

```bash
# Server tests
cd server && npm test

# Client tests
cd client && npm test
```

## API Documentation

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Create new account | No |
| POST | /api/auth/login | Login to existing account | No |
| GET | /api/auth/me | Get current user profile | Yes |

### Projects

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/projects | List user's projects | Yes |
| GET | /api/projects/:id | Get project details | Yes |
| POST | /api/projects | Create project | Yes |
| PUT | /api/projects/:id | Update project | Yes |
| DELETE | /api/projects/:id | Delete project | Yes |
| POST | /api/projects/:id/members | Add team member | Yes |

### Tasks

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/tasks | List tasks (filter by projectId, status, etc.) | Yes |
| GET | /api/tasks/:id | Get task details | Yes |
| POST | /api/tasks | Create task | Yes |
| PUT | /api/tasks/:id | Update task | Yes |
| DELETE | /api/tasks/:id | Delete task | Yes |

### Subscriptions

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/subscriptions/plans | List available plans | No |
| GET | /api/subscriptions/me | Get current subscription | Yes |
| PUT | /api/subscriptions/plan | Change plan | Yes |
| POST | /api/subscriptions/cancel | Cancel subscription | Yes |
| GET | /api/subscriptions/invoices | Get billing history | Yes |

### Admin

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | /api/admin/users | List all users | Admin |
| GET | /api/admin/users/:id | Get user details | Admin |
| PUT | /api/admin/users/:id/role | Update user role | Admin |
| DELETE | /api/admin/users/:id | Delete user | Admin |
| GET | /api/admin/analytics | Get platform analytics | Admin |

## Architecture

### Authentication Flow

1. User registers/logs in via `/api/auth`
2. Server validates credentials and returns JWT token
3. Client stores token in localStorage
4. Subsequent API requests include `Authorization: Bearer <token>` header
5. Server middleware verifies token and attaches user to request

### Subscription Flow

1. User selects a plan on the Billing page
2. Frontend sends plan change request to `/api/subscriptions/plan`
3. Server updates subscription record with new plan, price, and period dates
4. If plan is paid, an Invoice record is created with status "paid" (simulated)
5. User can view invoices in billing history

### WebSocket Integration

1. Client connects to Socket.io server on page load
2. User joins a project room via `join-project` event
3. When tasks are updated, server emits `task-changed` to the project room
4. All connected clients in that room receive real-time updates

## CI/CD Pipeline

The GitHub Actions workflow includes:

1. **Lint & Test** (all branches)
   - Install dependencies for both client and server
   - Run TypeScript compilation
   - Execute test suites
   - Lint code style

2. **Docker Build** (main branch only)
   - Build production Docker image
   - Cache layers for faster builds

3. **Deploy** (main branch only)
   - Configure deployment target (Railway, AWS, Heroku, etc.)
   - Deploy containerized application

## Deployment

### Deploy to Railway (Recommended)

1. Push code to GitHub repository
2. Connect Railway to your GitHub repo
3. Add MongoDB plugin in Railway dashboard
4. Set environment variables in Railway dashboard
5. Deploy with automatic HTTPS

### Deploy with Docker

```bash
# Build image
docker build -t saas-app .

# Run container
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb://your-mongo-uri \
  -e JWT_SECRET=your-secret \
  saas-app
```

