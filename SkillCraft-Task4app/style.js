const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("category");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

addTaskBtn.addEventListener("click", addTask);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});

function addTask() {
    const text = taskInput.value.trim();
    const category = categoryInput.value;
    const date = taskDate.value;

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        id: Date.now(),
        text,
        category,
        date,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";

    renderTasks();
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.className = task.completed ? "task completed" : "task";

        li.innerHTML = `
            <div class="task-info">
                <div class="task-title">${task.text}</div>
                <span class="task-category">${task.category}</span>
                <span class="task-date">
                    ${task.date ? task.date.replace("T"," | ") : "No Date"}
                </span>
            </div>

            <div class="actions">
                <button class="complete-btn"
                onclick="toggleComplete(${task.id})">
                ✓
                </button>

                <button class="edit-btn"
                onclick="editTask(${task.id})">
                Edit
                </button>

                <button class="delete-btn"
                onclick="deleteTask(${task.id})">
                Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleComplete(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    const updatedText = prompt(
        "Edit Task",
        task.text
    );

    if (updatedText && updatedText.trim() !== "") {

        task.text = updatedText.trim();

        saveTasks();
        renderTasks();
    }
}

function deleteTask(id) {

    if (confirm("Delete this task?")) {

        tasks = tasks.filter(
            task => task.id !== id
        );

        saveTasks();
        renderTasks();
    }
}

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

renderTasks();