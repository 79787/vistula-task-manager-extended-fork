// Main page logic
const $ = id => document.getElementById(id);
let categories = [];
let editingId = null;

function showError(e) { $('error').textContent = e.message || e; }

// GET /categories?select=*
async function loadCategories() {
  categories = await api('categories?select=*&order=id');
  $('categoryList').innerHTML = categories.map(c => `<span>${esc(c.name)}</span>`).join('');
  const opts = categories.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
  $('category').innerHTML = opts;
  const f = $('filterCategory').value;
  $('filterCategory').innerHTML = `<option value="">All categories</option>` + opts;
  $('filterCategory').value = f;
}

// GET /tasks?select=*,categories(name) + filters
async function loadTasks() {
  let q = 'tasks?select=*,categories(name)&order=id';
  const cat = $('filterCategory').value;
  const st = $('filterStatus').value;
  if (cat) q += `&category_id=eq.${cat}`;
  if (st) q += `&completed=eq.${st}`;
  const tasks = await api(q);
  $('taskList').innerHTML = tasks.length ? tasks.map(t => `
    <li class="task ${t.completed ? 'done' : ''}">
      <input type="checkbox" ${t.completed ? 'checked' : ''} onchange="toggleTask(${t.id}, this.checked)">
      <div class="body">
        <span class="title">${esc(t.title)}</span>
        <span class="tag">${esc(t.categories?.name || 'No category')}</span>
        ${t.description ? `<div class="desc">${esc(t.description)}</div>` : ''}
      </div>
      <button class="ghost" onclick='startEdit(${JSON.stringify(t)})'>Edit</button>
      <button class="danger" onclick="deleteTask(${t.id})">Delete</button>
    </li>`).join('') : '<li class="desc">No tasks</li>';
}

// POST /categories
$('categoryForm').onsubmit = async e => {
  e.preventDefault();
  try {
    await api('categories', { method: 'POST', body: JSON.stringify({ name: $('categoryName').value.trim() }) });
    $('categoryName').value = '';
    await loadCategories();
  } catch (err) { showError(err); }
};

// POST /tasks or PATCH /tasks?id=eq.X
$('taskForm').onsubmit = async e => {
  e.preventDefault();
  const body = {
    title: $('title').value.trim(),
    description: $('description').value.trim() || null,
    category_id: Number($('category').value)
  };
  try {
    if (editingId) await api(`tasks?id=eq.${editingId}`, { method: 'PATCH', body: JSON.stringify(body) });
    else await api('tasks', { method: 'POST', body: JSON.stringify(body) });
    resetForm();
    await loadTasks();
  } catch (err) { showError(err); }
};

async function toggleTask(id, completed) {
  try { await api(`tasks?id=eq.${id}`, { method: 'PATCH', body: JSON.stringify({ completed }) }); await loadTasks(); }
  catch (err) { showError(err); }
}

async function deleteTask(id) {
  if (!confirm('Delete this task?')) return;
  try { await api(`tasks?id=eq.${id}`, { method: 'DELETE' }); await loadTasks(); }
  catch (err) { showError(err); }
}

function startEdit(t) {
  editingId = t.id;
  $('title').value = t.title;
  $('description').value = t.description || '';
  $('category').value = t.category_id;
  $('formTitle').textContent = 'Edit task #' + t.id;
  $('submitBtn').textContent = 'Save';
  $('cancelEdit').hidden = false;
}

function resetForm() {
  editingId = null;
  $('taskForm').reset();
  $('formTitle').textContent = 'New task';
  $('submitBtn').textContent = 'Add task';
  $('cancelEdit').hidden = true;
}

function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

$('cancelEdit').onclick = resetForm;
$('filterCategory').onchange = () => loadTasks().catch(showError);
$('filterStatus').onchange = () => loadTasks().catch(showError);

loadCategories().then(loadTasks).catch(showError);
