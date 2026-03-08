const taskInput = document.querySelector('.task-input');
const addBtn = document.querySelector('.add-btn');
const taskList = document.querySelector('.task-list');
const filterBtns = document.querySelectorAll('.filter-item');

addBtn.onclick = () => {
    const text = taskInput.value.trim();
    if (text === "") return;

    const li = document.createElement('li');
    li.className = 'todo-item'; 
    li.innerHTML = `
        <label>
            <input type="checkbox" class="toggle-checkbox">
            <span>${text}</span>
        </label>
        <button class="delete-btn">🗑️</button>
    `;

    const checkbox = li.querySelector('.toggle-checkbox');
    checkbox.onchange = () => {
        li.classList.toggle('completed'); 
        applyFilter(); 
    };

    li.querySelector('.delete-btn').onclick = () => {
        li.remove();
    };

    taskList.appendChild(li);
    taskInput.value = "";
    applyFilter();
};

filterBtns.forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.filter-item.active').classList.remove('active');
        btn.classList.add('active');
        applyFilter();
    };
});

function applyFilter() {
    const activeFilter = document.querySelector('.filter-item.active').dataset.filter;
    const allTasks = document.querySelectorAll('.todo-item');

    allTasks.forEach(task => {
        const isDone = task.classList.contains('completed');

        if (activeFilter === 'all') {
            task.style.display = 'flex';
        } else if (activeFilter === 'active') {
            task.style.display = isDone ? 'none' : 'flex';
        } else if (activeFilter === 'completed') {
            task.style.display = isDone ? 'flex' : 'none';
        }
    });
}