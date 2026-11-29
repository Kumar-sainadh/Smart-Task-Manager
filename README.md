# Smart Task Manager — Advanced Web Technology Mini Project

A simple full-stack task manager built with HTML, CSS, JavaScript, Node.js and Express.

## Features
- Add, complete, and delete tasks
- Responsive interface
- REST API backend
- In-memory task storage (resets when the backend restarts)

## Project structure
- `frontend/` — deploy this folder to Vercel
- `backend/` — deploy this folder to Render

## 1. Run locally

### Backend
```bash
cd backend
npm install
npm start
```
The API runs at `http://localhost:5000`.

### Frontend
Open `frontend/index.html` with a local static server (for example, VS Code Live Server).
The frontend defaults to `http://localhost:5000`.

## 2. Deploy backend to Render
1. Push the project to GitHub.
2. In Render, create **New → Web Service** and connect the repository.
3. Set **Root Directory** to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. After deployment, copy the service URL, e.g. `https://your-api.onrender.com`.

## 3. Deploy frontend to Vercel
1. In Vercel, import the same GitHub repository.
2. Set **Root Directory** to `frontend`.
3. Add an environment variable:
   - Name: `VITE_API_URL`
   - Value: your Render URL (without a trailing slash)
4. Deploy. The frontend reads this variable at build time when using Vite.

This starter uses plain static HTML, so for the simplest deployment, edit `frontend/config.js` and replace the default API URL with your Render URL before deploying. Alternatively, keep the local default while testing locally.

## API endpoints
- `GET /api/tasks` — list tasks
- `POST /api/tasks` — create task (`{ "title": "Study HTML" }`)
- `PATCH /api/tasks/:id` — toggle completion
- `DELETE /api/tasks/:id` — delete task
- `GET /api/health` — health check

## Important
This project uses in-memory storage for beginner-friendly demonstration. Tasks are not permanently saved and may reset when Render restarts the service. For permanent storage, connect MongoDB or PostgreSQL.
