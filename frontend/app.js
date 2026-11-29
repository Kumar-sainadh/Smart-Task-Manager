const API = `${window.API_BASE_URL}/api`;
const list = document.getElementById('task-list');
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const count = document.getElementById('task-count');
const message = document.getElementById('message');

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle('error', isError);
}

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

function renderTasks(tasks) {
  list.innerHTML = '';
  const done = tasks.filter(task => task.completed).length;
  count.textContent = `${tasks.length} tasks · ${done} completed`;

  if (!tasks.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'No tasks yet. Add your first task above!';
    list.appendChild(empty);
    return;
  }

  tasks.forEach(task => {
    const item = document.createElement('li');
    item.className = `task ${task.completed ? 'completed' : ''}`;

    const toggle = document.createElement('button');
    toggle.className = 'check';
    toggle.type = 'button';
    toggle.textContent = task.completed ? '✓' : '';
    toggle.setAttribute('aria-label', task.completed ? 'Mark as incomplete' : 'Mark as complete');
    toggle.addEventListener('click', async () => {
      try { await request(`/tasks/${task.id}`, { method: 'PATCH' }); await loadTasks(); }
      catch (error) { showMessage(error.message, true); }
    });

    const title = document.createElement('span');
    title.className = 'task-title';
    title.textContent = task.title;

    const remove = document.createElement('button');
    remove.className = 'delete';
    remove.type = 'button';
    remove.textContent = '×';
    remove.setAttribute('aria-label', 'Delete task');
    remove.addEventListener('click', async () => {
      try { await request(`/tasks/${task.id}`, { method: 'DELETE' }); await loadTasks(); showMessage('Task deleted.'); }
      catch (error) { showMessage(error.message, true); }
    });

    item.append(toggle, title, remove);
    list.appendChild(item);
  });
}

async function loadTasks() {
  try {
    const tasks = await request('/tasks');
    renderTasks(tasks);
    showMessage('');
  } catch (error) {
    count.textContent = 'Could not connect to API';
    showMessage(`${error.message}. Check the backend URL in config.js and make sure the API is running.`, true);
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  try {
    await request('/tasks', { method: 'POST', body: JSON.stringify({ title }) });
    input.value = '';
    await loadTasks();
    showMessage('Task added successfully.');
  } catch (error) { showMessage(error.message, true); }
});

document.getElementById('refresh-btn').addEventListener('click', loadTasks);
loadTasks();
