# SheenPath Backend

This is the backend API for SheenPath, a student-focused career and learning guidance platform. It is built using the MERN stack (Node.js, Express, MongoDB).

## Features

- **User Authentication**: Student signup, login, JWT-based auth, password hashing.
- **User Profile**: Manage student details, interests, and goals.
- **Learning Paths**: Browse curated learning paths with resources.
- **Progress Tracking**: Track started and completed paths.
- **Admin**: Protected routes to manage learning paths.

## Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens)
- Bcryptjs (Password Hashing)

## Setup

1.  Navigate to the `backend` directory.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root of `backend` and add your environment variables (see `.env.example`).
    ```env
    NODE_ENV=development
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_secret_key
    ```
4.  Run the server:
    ```bash
    npm run dev
    ```

## API Endpoints

### Auth
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user and get token

### Users
- `GET /api/users/profile` - Get current user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)

### Learning Paths
- `GET /api/paths` - Get all learning paths
- `GET /api/paths/:id` - Get single learning path
- `GET /api/paths/recommend` - Get recommended paths based on interests (Protected)
- `POST /api/paths` - Create a learning path (Admin only)
- `PUT /api/paths/:id` - Update a learning path (Admin only)
- `DELETE /api/paths/:id` - Delete a learning path (Admin only)

### Progress
- `GET /api/progress` - Get user's progress (Protected)
- `POST /api/progress` - Update progress for a path (Protected)

## Example API Request/Response

**Login Request:**
```json
POST /api/auth/login
{
  "email": "student@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "_id": "64f1b2...",
  "name": "John Doe",
  "email": "student@example.com",
  "role": "student",
  "token": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

**Update Progress Request:**
```json
POST /api/progress
Header: Authorization: Bearer <token>
{
  "pathId": "64f1c3...",
  "status": "started",
  "percentage": 25
}
```
