# TaskFlow — Full-Stack To-Do Manager

**TaskFlow** is a full-stack task management application designed to help users organize their daily activities, manage priorities, and track their progress through a clean and responsive dashboard.

Built using React.js, Node.js, Express.js, and MongoDB, TaskFlow provides secure user authentication and personal task management. Each user can create an account and manage their own tasks independently.

---

## ✨ Features

### 🔐 User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- Session verification.
- User-specific data access.

### 📋 Task Management
- Create new tasks.
- View all personal tasks.
- Update existing tasks.
- Delete tasks.
- Mark tasks as completed or in progress.
- Add task descriptions.
- Set optional due dates.

### 📊 Dashboard
- Clean and responsive dashboard.
- Total task counter.
- In-progress task counter.
- Completed task counter.
- Task completion percentage.
- Visual progress indicator.

### 🔎 Search & Filtering
- Search tasks by title and description.
- Filter all tasks.
- View in-progress tasks.
- View completed tasks.
- Clear filters to return to the complete task list.

### 🛡️ Security & Data Protection
- Password hashing with bcrypt.
- JWT authentication middleware.
- User ownership verification for task operations.
- Server-side input validation.
- API rate limiting.
- Helmet security headers.
- CORS origin restrictions.
- MongoDB data persistence.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development and build tool |
| JavaScript | Application logic |
| CSS3 | Styling and responsive design |
| Lucide React | Icons |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| JWT | User authentication |
| bcryptjs | Password hashing |
| Helmet | HTTP security headers |
| Git & GitHub | Version control |

---

## 📁 Project Structure

```text
to-do-list-full/
│
├── backend/
│   ├── middleware/
│   │   ├── auth.js
│   │   └── error.js
│   │
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── db.js
│   ├── request.http
│   └── server.js
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthPage.jsx
│   │   │   └── Dashboard.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── main.jsx
│   │   └── style.css
│   │
│   ├── .env.example
│   ├── index.html
│   └── package.json
│
├── .env.example
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account or a local MongoDB instance
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/Nirmal46/to-do-list-full.git
```

### 2. Navigate to the Project

```bash
cd to-do-list-full
```

### 3. Install Backend Dependencies

From the project root, run:

```bash
npm install
```

### 4. Install Frontend Dependencies

```bash
npm --prefix frontend install
```

### 5. Configure Environment Variables

Create a `.env` file in the project root using the provided example:

```bash
cp .env.example .env
```

Configure the following variables:

```env
PORT=5001
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key_at_least_32_characters
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

**Environment variable descriptions:**

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret used to sign JWT tokens |
| JWT_EXPIRES_IN | JWT expiration duration |
| CLIENT_ORIGIN | Allowed frontend origin |

Generate a strong JWT secret and never commit your actual `.env` file to GitHub.

### 6. Configure Frontend Environment Variables

Create a `.env` file inside the frontend directory:

```bash
cp frontend/.env.example frontend/.env
```

Configure:

```env
VITE_API_URL=http://localhost:5001/api
```

This specifies the backend API base URL used by the frontend.

### 7. Run the Application

From the project root:

```bash
npm run dev
```

This starts both the frontend and backend development servers.

**Application URLs:**

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5001 |
| API Health Check | http://localhost:5001/api/health |

---

## 🔌 API Documentation

The backend provides RESTful API endpoints for authentication and task management.

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/auth/me` | Retrieve the authenticated user |

### Task Management Endpoints

All task endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all personal tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Additional Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API availability |

### Authentication Header

For protected task endpoints, include the JWT token:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example: Create a Task

```json
{
  "title": "Complete project report",
  "description": "Finish the documentation and testing sections.",
  "isCompleted": false,
  "dueDate": "2026-12-28"
}
```

### Task Filtering

The task API also supports filtering by completion status:

```http
GET /api/tasks?completed=true
```

```http
GET /api/tasks?completed=false
```

---

## 🗄️ Database Structure

TaskFlow uses MongoDB with Mongoose for database management.

### User Model

Stores registered user information.

| Field | Description |
|---|---|
| name | User's name |
| email | Unique email address |
| password | Hashed password |
| createdAt | Account creation timestamp |
| updatedAt | Last update timestamp |

### Task Model

Stores individual user tasks.

| Field | Description |
|---|---|
| user | Reference to the task owner |
| title | Task title |
| description | Task description |
| isCompleted | Completion status |
| dueDate | Optional task deadline |
| createdAt | Task creation timestamp |
| updatedAt | Last update timestamp |

Each task is associated with a specific user through a MongoDB ObjectId reference. This ensures users can access and manage only their own tasks through the API.

---

## 🧪 Testing

The backend includes a `backend/request.http` file containing sample HTTP requests for testing the API.

The following functionality can be tested:

- User registration.
- User login and authentication.
- Retrieving the current user.
- Creating tasks.
- Retrieving personal tasks.
- Updating task information.
- Updating task completion status.
- Deleting tasks.
- Verifying protected routes.
- Checking user-specific task ownership.

---

## 🔒 Security Considerations

TaskFlow implements several security measures:

- Passwords are hashed using bcryptjs before database storage.
- JWT tokens are used to authenticate users.
- Authentication middleware protects task endpoints.
- Task queries verify ownership before allowing access or modification.
- Server-side validation prevents invalid task data.
- Rate limiting helps reduce excessive API requests.
- Helmet adds HTTP security headers.
- CORS restricts requests from unauthorized browser origins.
- Environment variables keep sensitive configuration outside source code.

The frontend stores authentication tokens in `sessionStorage`, rather than persistent local storage.

---

## 🚀 Available Scripts

Run these commands from the project root:

| Command | Description |
|---|---|
| `npm run dev` | Start frontend and backend together |
| `npm run dev:api` | Start backend development server |
| `npm run dev:web` | Start frontend development server |
| `npm start` | Start backend server |
| `npm run build` | Build the frontend for production |

For frontend preview:

```bash
cd frontend
npm run preview
```

---

## 🎯 Project Objectives

The main objectives of TaskFlow are:

- Develop a full-stack task management application.
- Implement secure user authentication.
- Build RESTful APIs using Express.js.
- Integrate MongoDB for persistent data storage.
- Create an interactive and responsive React dashboard.
- Implement user-specific task management.
- Apply practical full-stack development and software engineering concepts.

---

## 👨‍💻 Author

**Nirmal Basyal**

GitHub: [@Nirmal46](https://github.com/Nirmal46)

Project Repository: [TaskFlow – to-do-list-full](https://github.com/Nirmal46/to-do-list-full)

---

**TaskFlow — Your day, in flow.**

*Built with React.js, Node.js, Express.js, and MongoDB.*
