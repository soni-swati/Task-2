const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const pendingList = document.getElementById('pendingList');
const completedList = document.getElementById('completedList');

function createTask(text, completed = false) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;

  const span = document.createElement('span');
  span.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');

  checkbox.addEventListener('change', () => {
    if (checkbox.checked) {
      li.classList.add('completed');
      completedList.appendChild(li);
    } else {
      li.classList.remove('completed');
      pendingList.appendChild(li);
    }
  });


  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  if (completed) {
    li.classList.add('completed');
    completedList.appendChild(li);
  } else {
    pendingList.appendChild(li);
  }
}


addBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (text === '') {
    alert('Please enter a task');
    return;
  }
  createTask(text);
  taskInput.value = '';
});

 