# CollEdge Tracker

A full-stack task management application built with the MERN stack.

## Tech Stack

- **Frontend:** React.js (Vite)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas

## Features

- Create, read, update, and delete tasks
- Filter by status and priority
- Sort tasks by date, priority, or name
- Search through tasks
- Inline status toggling
- Due date tracking with overdue alerts
- Form validation (client + server side)
- Toast notifications
- Responsive design
- Dashboard stats

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Backend Setup

```bash
cd backend
cp .env.example .env
# update MONGODB_URI in .env
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks (supports query filters) |
| GET | /api/tasks/stats | Get task counts by status |
| GET | /api/tasks/:id | Get single task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

### Query Parameters

- `status` - pending, in-progress, done
- `priority` - low, medium, high
- `sort` - createdAt, dueDate, priority, title

## Deployment

- Frontend: Vercel
- Backend: Render

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://...
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```
