const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoItemsContainer = document.getElementById('todo-items');
const totalVal = document.getElementById('total-val');
const clearAllBtn = document.getElementById('clear-all-btn');
const setCompletedBtn = document.getElementById('set-completed-btn');
const clearCompletedBtn = document.getElementById('clear-completed-btn');
const searchInput = document.getElementById('search-input');
const statusFilter = document.getElementById('status-filter');

let todos = [];

function formatDate(date) {
    return date
        .toLocaleString('uz-UZ', { hour12: false })
        .replace(/\./g, '/');
}

function renderTodos() {
    const query = searchInput.value.toLowerCase().trim();
    const status = statusFilter.value;

    const filteredTodos = todos.filter(todo => {
        const matchesSearch = todo.text.toLowerCase().includes(query);
        const matchesStatus =
            status === 'All' ||
            (status === 'Completed' && todo.completed) ||
            (status === 'Active' && !todo.completed);

        return matchesSearch && matchesStatus;
    });

    todoItemsContainer.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoItemsContainer.innerHTML =
            '<p class="empty-msg">Hech narsa topilmadi...</p>';
    } else {
        filteredTodos.forEach(todo => {
            const div = document.createElement('div');
            div.className = `todo-item ${todo.completed ? 'completed' : ''}`;

            div.innerHTML = `
                <div class="todo-text">
                    <span style="text-decoration:${todo.completed ? 'line-through' : 'none'}">
                        ${todo.text}
                    </span>
                    <span class="todo-time">${todo.time}</span>
                </div>
                <input type="checkbox" ${todo.completed ? 'checked' : ''}>
            `;

            const checkbox = div.querySelector('input');
            checkbox.addEventListener('change', () => toggleTodo(todo.id));

            todoItemsContainer.appendChild(div);
        });
    }

    totalVal.textContent = filteredTodos.length;
}

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') addTodo();
});

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) return;

    todos.push({
        id: Date.now(),
        text,
        completed: false,
        time: formatDate(new Date())
    });

    todoInput.value = '';
    renderTodos();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

searchInput.addEventListener('input', renderTodos);
statusFilter.addEventListener('change', renderTodos);

setCompletedBtn.addEventListener('click', () => {
    todos.forEach(todo => (todo.completed = true));
    renderTodos();
});

clearCompletedBtn.addEventListener('click', () => {
    todos = todos.filter(todo => !todo.completed);
    renderTodos();
});

clearAllBtn.addEventListener('click', () => {
    todos = [];
    renderTodos();
});

renderTodos();
