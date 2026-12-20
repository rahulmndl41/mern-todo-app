# MERN Todo Application

A full-stack Todo application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). It allows users to register, log in, and manage their personal tasks.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes
- Create, view, edit, and delete tasks
- Mark tasks as completed
- Set task descriptions and due dates
- Task statistics and progress tracking
- Loading and error messages
- Responsive user interface
- MongoDB data storage

## Technologies Used

**Frontend**
- React.js
- Vite
- React Router
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
mern-todo-app/
├── Backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── Client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── AuthContext.jsx
│   │   └── Todo.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd mern-todo-app
```

### 2. Configure the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder.

Add the following configuration:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
PORT=5000
```

Replace the placeholder values with your own MongoDB connection string and a strong JWT secret.

### 3. Start the Backend

```bash
npm start
```

The backend runs at:

`http://localhost:5000`

### 4. Configure the Frontend

Open another terminal:

```bash
cd Client
npm install
```

### 5. Start the Frontend

```bash
npm run dev
```

Open the local address provided by Vite, usually:

`http://localhost:5173`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Log in an existing user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/todos | Get user's tasks |
| POST | /api/todos | Create a task |
| PUT | /api/todos/:id | Update a task |
| DELETE | /api/todos/:id | Delete a task |

Task endpoints require a valid JWT in the Authorization header.

## Database

MongoDB is used to store user accounts and tasks.

Each task is associated with its owner through a user ID. This keeps users' task data separate.

## Author

Developed as a MERN Stack Todo Application project.