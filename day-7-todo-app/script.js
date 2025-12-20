// Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const errorMsg = document.getElementById('errorMsg');
const totalCountEl = document.getElementById('totalCount');
const completedCountEl = document.getElementById('completedCount');
const filterBtns = document.querySelectorAll('.filter-btn');
const toggleThemeBtn = document.getElementById('toggleTheme');
const body = document.body;

// Task array
let tasks = [];

// Add task
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
        errorMsg.innerText = 'Task cannot be empty';
        return;
    }
    errorMsg.innerText = '';
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    tasks.push(task);
    taskInput.value = '';
    renderTasks();
});

// Render tasks
function renderTasks(filter = 'all') {
    taskList.innerHTML = '';
    let total = 0;
    let completed = 0;

    tasks.forEach(task => {
        if (filter === 'completed' && !task.completed) return;
        if (filter === 'pending' && task.completed) return;

        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">${task.text}</span>
            <div>
                <button class="btn btn-success btn-sm completeBtn">${task.completed ? 'Undo' : 'Done'}</button>
                <button class="btn btn-warning btn-sm editBtn">Edit</button>
                <button class="btn btn-danger btn-sm deleteBtn">Delete</button>
            </div>
        `;
        taskList.appendChild(li);

        // Count
        total++;
        if(task.completed) completed++;

        // Button events
        li.querySelector('.deleteBtn').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTasks(getCurrentFilter());
        });

        li.querySelector('.editBtn').addEventListener('click', () => {
            const newText = prompt('Edit task:', task.text);
            if(newText !== null && newText.trim() !== ''){
                task.text = newText.trim();
                renderTasks(getCurrentFilter());
            }
        });

        li.querySelector('.completeBtn').addEventListener('click', () => {
            task.completed = !task.completed;
            renderTasks(getCurrentFilter());
        });
    });

    totalCountEl.innerText = total;
    completedCountEl.innerText = completed;
}

// Filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks(btn.getAttribute('data-filter'));
    });
});

function getCurrentFilter() {
    return document.querySelector('.filter-btn.active').getAttribute('data-filter');
}

// Dark mode toggle
toggleThemeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});

// Initial render
renderTasks();
