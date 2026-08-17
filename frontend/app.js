const STORAGE_KEY = 'todo_list';

const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
const errorDiv = document.getElementById('error');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const pendingCount = document.getElementById('pendingCount');
const doneCount = document.getElementById('doneCount');

function showError(msg) {
  if (!msg) { errorDiv.style.display = 'none'; return; }
  errorDiv.textContent = msg;
  errorDiv.style.display = 'block';
}

function updateStats(todos) {
  const total = todos.length;
  const done = todos.filter(t => t.isCompleted).length;
  const pending = total - done;
  totalCount.textContent = total;
  pendingCount.textContent = pending;
  doneCount.textContent = done;
}

function getTodos() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveTodos(todos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos(todos) {
  updateStats(todos);

  if (todos.length === 0) {
    list.innerHTML = '';
    emptyState.style.display = 'flex';
    return;
  }
  emptyState.style.display = 'none';

  list.innerHTML = todos.map(t => `
    <li class="todo-item ${t.isCompleted ? 'completed' : ''}" data-id="${t.id}">
      <input type="checkbox" class="checkbox" ${t.isCompleted ? 'checked' : ''}>
      <span class="title ${t.isCompleted ? 'completed' : ''}">${escapeHtml(t.title)}</span>
      <input type="text" class="edit-input" style="display:none" value="${escapeHtml(t.title)}">
      <div class="actions">
        <button class="edit-btn" title="Editar">✎</button>
        <button class="delete-btn" title="Excluir">✕</button>
      </div>
    </li>
  `).join('');
}

function escapeHtml(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

function loadList() {
  loading.classList.add('active');
  list.innerHTML = '';
  emptyState.style.display = 'none';
  const todos = getTodos();
  renderTodos(todos);
  loading.classList.remove('active');
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;

  const todos = getTodos();
  const newTodo = {
    id: Date.now(),
    title,
    isCompleted: false
  };
  todos.push(newTodo);
  saveTodos(todos);
  input.value = '';
  loadList();
  input.focus();
});

list.addEventListener('change', (e) => {
  if (!e.target.classList.contains('checkbox')) return;
  const li = e.target.closest('.todo-item');
  const id = Number(li.dataset.id);
  const isCompleted = e.target.checked;

  const todos = getTodos();
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.isCompleted = isCompleted;
    saveTodos(todos);
    renderTodos(todos);
  }
});

list.addEventListener('click', (e) => {
  const li = e.target.closest('.todo-item');
  if (!li) return;

  if (e.target.classList.contains('delete-btn')) {
    if (!confirm('Excluir tarefa?')) return;
    const id = Number(li.dataset.id);
    const todos = getTodos().filter(t => t.id !== id);
    saveTodos(todos);
    loadList();
    return;
  }

  if (e.target.classList.contains('edit-btn')) {
    const titleEl = li.querySelector('.title');
    const editInput = li.querySelector('.edit-input');
    const editBtn = li.querySelector('.edit-btn');
    titleEl.style.display = 'none';
    editInput.style.display = 'block';
    editInput.value = titleEl.textContent;
    editInput.focus();
    editBtn.textContent = '💾';
    editBtn.className = 'save-btn';
    return;
  }

  if (e.target.classList.contains('save-btn')) {
    const editInput = li.querySelector('.edit-input');
    const newTitle = editInput.value.trim();
    if (!newTitle) return;
    const id = Number(li.dataset.id);

    const todos = getTodos();
    const todo = todos.find(t => t.id === id);
    if (todo) {
      todo.title = newTitle;
      saveTodos(todos);
      renderTodos(todos);
    }
  }
});

list.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.classList.contains('edit-input')) {
    const li = e.target.closest('.todo-item');
    const saveBtn = li.querySelector('.save-btn');
    if (saveBtn) saveBtn.click();
  }
  if (e.key === 'Escape' && e.target.classList.contains('edit-input')) {
    loadList();
  }
});

loadList();
