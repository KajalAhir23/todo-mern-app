# My To-Do (MERN To-Do Management App)

A simple, clean and responsive To-Do management application built with the MERN stack. Users can create tasks, view them on a dashboard, edit details, mark tasks as completed or pending, search and filter, and delete tasks.

All data comes from a REST API backed by MongoDB. No task data is hard-coded in the frontend.

## Features

- Dashboard with summary cards: Total, Pending and Completed tasks
- Add and edit tasks in a modal form (title, description, due date, priority, status)
- Mark a task as Completed or Pending with one click
- Delete a task with a confirmation dialog
- Search tasks by title
- Filter by status and by priority (filters work together with search)
- Loading indicator, empty state, and success and error messages
- Basic form validation on the frontend and full validation on the backend
- Responsive layout for desktop and mobile
- Dark mode: switch between light and dark theme using the button in the header

## Tech Stack

| Layer    | Technology                                   |
| -------- | -------------------------------------------- |
| Frontend | React (Vite), Axios, plain CSS with variables |
| Backend  | Node.js, Express.js                          |
| Database | MongoDB (Atlas) with Mongoose                |
| Tools    | Postman, Nodemon, dotenv, CORS               |

## Project Structure

```
To_do_app/
├── backend/
│   ├── config/          # database connection
│   ├── constants/       # allowed priority and status values
│   ├── controllers/     # request handling logic
│   ├── middleware/      # validation, error handler
│   ├── models/          # Mongoose schema
│   ├── routes/          # API routes
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── api/         # all API calls (Axios)
│   │   ├── components/  # UI components
│   │   ├── constants/   # labels, messages, dropdown values
│   │   ├── utils/       # helpers (filter, date format, error message)
│   │   ├── App.jsx
│   │   └── index.css    # styles with CSS variables
│   └── .env.example
├── screenshots/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- A MongoDB Atlas account (or a local MongoDB installation)
- Git

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd To_do_app
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file from the example and fill in your values:

```bash
# Windows
copy .env.example .env
# macOS / Linux
cp .env.example .env
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. You should see `MongoDB connected` in the terminal.

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file from the example (same copy command as above), then start the app:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Environment Variables

**backend/.env**

| Variable     | Description                                   | Example                      |
| ------------ | --------------------------------------------- | ---------------------------- |
| `PORT`       | Port the API runs on                          | `5000`                       |
| `MONGO_URI`  | MongoDB connection string                     | `your_mongodb_connection_string` |
| `CLIENT_URL` | Frontend URL allowed by CORS                  | `http://localhost:5173`      |

**frontend/.env**

| Variable       | Description              | Example                     |
| -------------- | ------------------------ | --------------------------- |
| `VITE_API_URL` | Base URL of the backend API | `http://localhost:5000/api` |

Real credentials are never committed. Only the `.env.example` files are in the repository.

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| GET    | `/tasks`             | Get all tasks (newest first) |
| GET    | `/tasks/:id`         | Get one task by ID     |
| POST   | `/tasks`             | Create a task          |
| PUT    | `/tasks/:id`         | Update a task          |
| PATCH  | `/tasks/:id/status`  | Update only the status |
| DELETE | `/tasks/:id`         | Delete a task          |

### Task model

| Field         | Type   | Rules                                      |
| ------------- | ------ | ------------------------------------------ |
| `title`       | String | Required, trimmed                          |
| `description` | String | Optional, default empty                    |
| `dueDate`     | Date   | Optional, default `null`                   |
| `priority`    | String | `Low`, `Medium` or `High` (default `Medium`) |
| `status`      | String | `Pending` or `Completed` (default `Pending`) |
| `createdAt`, `updatedAt` | Date | Added automatically (timestamps) |

### Example: create a task

`POST /api/tasks`

```json
{
  "title": "Prepare project report",
  "description": "Final draft",
  "dueDate": "2026-12-20",
  "priority": "High",
  "status": "Pending"
}
```

Response `201 Created`:

```json
{
  "success": true,
  "data": {
    "_id": "6b24f265bdebf9d1c8e355e6",
    "title": "Prepare project report",
    "description": "Final draft",
    "dueDate": "2026-12-20T00:00:00.000Z",
    "priority": "High",
    "status": "Pending",
    "createdAt": "2026-12-18T08:44:21.569Z",
    "updatedAt": "2026-12-18T08:44:21.569Z"
  }
}
```

### Example: update only the status

`PATCH /api/tasks/:id/status`

```json
{ "status": "Completed" }
```

### Error response format

All errors use one consistent format:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["Title is required"]
}
```

### HTTP status codes

| Code | Meaning                                            |
| ---- | -------------------------------------------------- |
| 200  | Request succeeded                                  |
| 201  | Task created                                       |
| 400  | Validation failed or invalid task ID               |
| 404  | Task or route not found                            |
| 500  | Unexpected server error                            |

## Validation and Error Handling

- Request validation runs in middleware before the controller: required title, allowed priority and status values, valid due date
- Invalid MongoDB IDs return `400` instead of crashing the server
- The Mongoose schema validates again as a second layer (`enum`, `required`, and `runValidators` on updates)
- A centralized error handler formats every error, and unexpected errors never leak internal details
- Unknown routes return a `404` JSON response

## Testing

All endpoints were tested in Postman with positive and negative cases:

- Create: valid full task, title only (defaults applied), missing title, blank title, invalid priority, invalid status, invalid date, empty body
- Get: all tasks, valid ID, invalid ID format, ID not found
- Update (PUT): valid update, missing title, invalid priority, invalid ID, ID not found
- Update status (PATCH): Completed, Pending, invalid status, empty body, invalid ID, ID not found
- Delete: valid delete, delete again (404), invalid ID
- Unknown route returns `404`

## Screenshots

| Dashboard | Add / Edit form |
| --------- | --------------- |
| ![Dashboard](screenshots/dashboard.png) | ![Task form](screenshots/task-form.png) |

| Filters and search | Delete confirmation |
| ------------------ | ------------------- |
| ![Filters](screenshots/filters.png) | ![Delete dialog](screenshots/delete-dialog.png) |

| Empty state | Mobile view |
| ----------- | ----------- |
| ![Empty state](screenshots/empty.png) | ![Mobile](screenshots/mobile.png) |

## Design Decisions

- **No hard-coded values**: database URI, API URL and CORS origin come from environment variables. Priority and status values, labels and messages are defined once in constants files.
- **Layered backend**: routes, middleware, controllers and models are separate, so each file has one job.
- **Separate API layer on the frontend**: components never call Axios directly. They use functions from `src/api`.
- **Derived data**: summary counts and filtered tasks are calculated from the task list instead of stored in extra state, so they never go out of sync.
- **PUT and PATCH**: PUT updates the whole task from the edit form, and PATCH changes only the status for the Mark Complete / Mark Pending button.
- **Dark mode with CSS variables**: all colors are defined once as CSS variables. Dark mode only switches a `data-theme` attribute on the page, which swaps the variable values, so no component needed separate dark styles.
## Author

Kajal Bhatiya