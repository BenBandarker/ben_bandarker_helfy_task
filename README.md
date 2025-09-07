## Task Manager — React + Express (In-Memory)

A simple Task Manager built with React (frontend) and Express/Node (backend) using in-memory storage (no DB).
It supports creating, viewing, updating, deleting, and toggling tasks, and displays tasks in a smooth endless carousel on the frontend.

## Structure

```
task-manager/
├─ backend/
│  ├─ server.js
│  ├─ package.json
│  ├─ .env
│  ├─ controllers/
│  │  └─ taskController.js
│  ├─ routes/
│  │  └─ taskRoutes.js
│  ├─ services/
│  │  └─ taskService.js
│  └─ middleware/
│     └─ errorHandler.js
└─ frontend/
   ├─ index.html
   ├─ package.json
   └─ src/
      ├─ main.jsx
      ├─ App.jsx
      ├─ services/api.js
      ├─ styles/app.css
      └─ components/
         ├─ TaskList.jsx
         ├─ TaskItem.jsx
         ├─ TaskForm.jsx
         └─ TaskFilter.jsx
├── .gitignore
└── README.md
```

### Running locally

## Backend

```bash
cd backend
npm install
# .env (optional): PORT=4000, FRONTEND_ORIGIN=http://localhost:3000
npm run dev    # or: npm start
```

- Server listens on **http://localhost:4000**
- API base path: **/api/tasks**

## Frontend (Vite)

```bash
cd frontend
npm install
npm run dev
# Open http://localhost:3000
```

- App runs on **http://localhost:3000**

### API (quick reference)

Base URL: http://localhost:4000/api/tasks

Endpoints

GET /api/tasks – list tasks

POST /api/tasks – create task

PUT /api/tasks/:id – update task

DELETE /api/tasks/:id – delete task

PATCH /api/tasks/:id/toggle – toggle completion

### Time breakdown

Backend API: ~70 min

Frontend core: ~120 min

Styling & polish: ~20 min

Testing & debugging: ~20 min
