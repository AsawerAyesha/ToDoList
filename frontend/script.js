const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

async function fetchTasks() {
    const res = await fetch("http://localhost:5000/tasks");
    const tasks = await res.json();
    renderTasks(tasks);
}

async function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return;
    
    await fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: taskText })
    });
    taskInput.value = "";
    fetchTasks();
}

async function deleteTask(id) {
    await fetch(`http://localhost:5000/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
}

async function editTask(id) {
    const newText = prompt("Edit your task:");
    if (!newText) return;
    await fetch(`http://localhost:5000/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newText })
    });
    fetchTasks();
}

function renderTasks(tasks) {
    taskList.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", addTask);
window.onload = fetchTasks;
