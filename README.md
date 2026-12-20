# TaskFlow — Full-Stack To-Do Manager

TaskFlow is a responsive task management application built with React and Vite, an Express REST API, MongoDB Atlas, and JWT authentication. Users can create an account, sign in, and manage only their own tasks.

## Features

- JWT signup, login, session verification, and protected task endpoints.
- Password hashing with bcrypt; passwords are never returned by the API.
- Create, read, update, complete, filter, and delete tasks.
- Server-side validation, ownership checks, rate limiting, Helmet security headers, and CORS allowlisting.
- Responsive dashboard, task search and filters, loading placeholders, and non-blocking error/success notices.
- MongoDB persistence with Mongoose schemas and timestamps.

## Project structure

```text
todo-list-api-main/
├── backend/
│   ├── middleware/       # JWT auth and error handling
│   ├── models/           # User and Task schemas
│   ├── routes/           # Authentication and task REST routes
│   ├── db.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/   # Auth page and task dashboard
│   │   ├── context/      # Authentication state
│   │   ├── services/     # Fetch client and bearer token
│   │   ├── main.jsx
│   │   └── style.css
│   ├── .env.example
│   └── package.json
├── .env.example
└── README.md
```

## Requirements

- Node.js 20 or later
- npm
- MongoDB Atlas cluster or local MongoDB instance

## Setup

1. Install backend dependencies from the project root:

   ```bash
   npm install
   ```

2. Install frontend dependencies:

   ```bash
   npm --prefix frontend install
   ```

3. Create the backend environment file:

   ```bash
   cp .env.example .env
   ```

   Set `MONGODB_URI` to your MongoDB connection string. Set `JWT_SECRET` to a unique random value of at least 32 characters. Never commit `.env` or share its contents. For example, generate a secret locally with `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

4. Create the frontend environment file:

   ```bash
   cp frontend/.env.example frontend/.env
   ```

   Set `VITE_API_URL` to the API base URL (default `http://localhost:5001/api`).

5. Start both applications from the root:

   ```bash
   npm run dev
   ```

   Frontend: `http://localhost:5173`  
   Backend: `http://localhost:5001`  
   Health check: `http://localhost:5001/api/health`

For separate processes, use `npm run dev:api` and `npm run dev:web`. To build the frontend, run `npm run build`.

## Database initialization

Create a MongoDB Atlas cluster and database user, then allow the development machine's IP address in Atlas Network Access. Copy the connection string into `MONGODB_URI` and replace the placeholders. Mongoose creates the `users` and `tasks` collections when the first corresponding documents are inserted; no manual SQL-style schema initialization is required. Task documents include a required `user` reference, so each account's data is isolated by the API.

## API reference

All task routes require `Authorization: Bearer <JWT>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register and return JWT + user |
| POST | `/api/auth/login` | Authenticate and return JWT + user |
| GET | `/api/auth/me` | Verify token and return current user |
| GET | `/api/tasks` | List current user's tasks; optional `?completed=true/false` |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Get one owned task |
| PATCH | `/api/tasks/:id` | Update title, description, due date, or completion |
| DELETE | `/api/tasks/:id` | Delete one owned task |
| GET | `/api/health` | API health check |

Example task payload:

```json
{
  "title": "Prepare project report",
  "description": "Write the implementation and results sections.",
  "isCompleted": false,
  "dueDate": "2026-12-28"
}
```

Successful create returns HTTP 201; successful reads/updates/deletes return HTTP 200. Invalid input returns HTTP 400, missing/invalid authentication returns HTTP 401, duplicate email returns HTTP 409, and missing resources return HTTP 404.

## Security notes

The frontend stores the short-lived JWT in `sessionStorage` and attaches it to API requests as a Bearer token. This is more limited than persistent `localStorage`, but JavaScript-accessible storage remains exposed to successful XSS. For a hardened production deployment, move authentication to Secure, HttpOnly, SameSite cookies and add CSRF protections. Always serve production traffic over HTTPS, rotate any credential that has been exposed, and use a strong unique JWT secret.

## Testing checklist

- Register a new account and sign in.
- Create a task with a title, description, and due date.
- Refresh and confirm tasks are loaded from MongoDB.
- Edit a task and toggle its completion state.
- Delete a task and confirm it disappears only after the API succeeds.
- Sign out and verify task endpoints reject unauthenticated requests.
- Register a second account and verify it cannot see the first account's tasks.

## Academic submission

Capture genuine screenshots of the running application and selected source files after local testing. Add your public GitHub repository URL to the report only after pushing the finished project and confirming that the repository is publicly accessible. Do not commit `.env`, database credentials, JWT secrets, or `node_modules`.
# to-do-list-full
