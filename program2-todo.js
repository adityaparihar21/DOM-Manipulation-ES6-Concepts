const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const stats = document.getElementById('items-left');

let todos = [];

function updateStats() {
    const remainingCount = todos.filter(t => !t.completed).length;
    stats.textContent = `${remainingCount} item${remainingCount === 1 ? '' : 's'} remaining`;
    
    if (todos.length === 0) {
        emptyState.style.display = 'flex';
    } else {
        emptyState.style.display = 'none';
    }
}

function createTodoElement(todo) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    if (todo.completed) li.classList.add('completed');
    li.dataset.id = todo.id;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'todo-content';

    const checkbox = document.createElement('div');
    checkbox.className = 'todo-checkbox';

    const textSpan = document.createElement('span');
    textSpan.className = 'todo-text';
    textSpan.textContent = todo.text;

    contentDiv.appendChild(checkbox);
    contentDiv.appendChild(textSpan);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.innerHTML = '&times;';

    li.appendChild(contentDiv);
    li.appendChild(deleteBtn);

    contentDiv.addEventListener('click', () => {
        todo.completed = !todo.completed;
        li.classList.toggle('completed');
        updateStats();
    });

    deleteBtn.addEventListener('click', () => {
        li.classList.add('removing');
        li.addEventListener('transitionend', () => {
            todos = todos.filter(t => t.id !== todo.id);
            li.remove();
            updateStats();
        });
    });

    return li;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    const todoEl = createTodoElement(newTodo);
    todoList.appendChild(todoEl);
    
    input.value = '';
    updateStats();
});

updateStats();
