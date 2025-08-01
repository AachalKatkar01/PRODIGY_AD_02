function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = taskText;

  const buttons = document.createElement('div');
  buttons.className = 'task-buttons';

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.className = 'edit-btn';
  editBtn.onclick = () => editTask(span);

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => li.remove();

  buttons.appendChild(editBtn);
  buttons.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(buttons);

  document.getElementById('taskList').appendChild(li);

  taskInput.value = '';
}

function editTask(span) {
  const newTask = prompt('Edit your task:', span.textContent);
  if (newTask !== null && newTask.trim() !== '') {
    span.textContent = newTask.trim();
  }
}
