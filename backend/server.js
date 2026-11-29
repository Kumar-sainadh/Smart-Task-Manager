const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, title: 'Learn HTML and CSS', completed: true },
  { id: 2, title: 'Practice JavaScript', completed: false },
  { id: 3, title: 'Build a REST API', completed: false }
];
let nextId = 4;

app.get('/', (_req, res) => {
  res.json({ message: 'Smart Task Manager API is running', health: '/api/health' });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', message: 'API is working correctly' });
});

app.get('/api/tasks', (_req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
  if (!title) return res.status(400).json({ error: 'Task title is required' });

  const task = { id: nextId++, title, completed: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(item => item.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.completed = !task.completed;
  res.json(task);
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const oldLength = tasks.length;
  tasks = tasks.filter(item => item.id !== id);
  if (tasks.length === oldLength) return res.status(404).json({ error: 'Task not found' });

  res.json({ message: 'Task deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Smart Task Manager API listening on port ${PORT}`);
});
