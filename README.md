# Task Management System API

A RESTful Task Management System built using Node.js, Express.js, MongoDB, and Mongoose. This application allows users to create, retrieve, update, delete, search, filter, and sort tasks through REST API endpoints.

## Features

- Create new tasks
- Retrieve all tasks
- Retrieve a single task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task statistics
- Input validation and error handling

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Postman
- dotenv

## Project Structure

```text
taskmanagement_system/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── taskController.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── models/
│   └── taskModel.js
│
├── routes/
│   └── taskRoutes.js
│
├── node_modules/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── postman_collection.json
├── README.md
└── server.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project folder

```bash
cd taskmanagement_system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

Add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmanagement
```

Make sure MongoDB is running locally.

### 5. Start the server

```bash
npm run dev
```

Server runs at:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

## Filtering Tasks

Filter by status:

```text
GET /api/tasks?status=Pending
```

Filter by priority:

```text
GET /api/tasks?priority=High
```

Combine filters:

```text
GET /api/tasks?status=Pending&priority=High
```

## Search Tasks

Search by title:

```text
GET /api/tasks?search=Assignment
```

## Sort Tasks

Latest tasks:

```text
GET /api/tasks?sort=latest
```

Oldest tasks:

```text
GET /api/tasks?sort=oldest
```

Sort by due date:

```text
GET /api/tasks?sort=dueDate
```

## Task Fields

| Field | Description |
|---|---|
| title | Task title (required) |
| description | Task description |
| status | Pending, In Progress, Completed |
| priority | Low, Medium, High |
| dueDate | Task deadline |
| createdAt | Automatically generated creation date |
| updatedAt | Automatically generated update date |

## Testing

All API endpoints can be tested using Postman.

Import the `postman_collection.json` file to access the saved API requests.

## Environment Variables

The application uses the following environment variables:

- `PORT` – Server port number.
- `MONGO_URI` – MongoDB connection string.

Never upload your actual `.env` file or database credentials to GitHub.

## Author

Monica Babu