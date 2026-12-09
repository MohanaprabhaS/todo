
let tasks = [];
let currentFilter = "all";

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: task,
        completed: false
    });

    input.value = "";
    displayTasks();
}

function displayTasks() {
    const list = document.getElementById("taskList");
    const search = document.getElementById("searchInput").value.toLowerCase();

    list.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.text.toLowerCase().includes(search);

        if (currentFilter === "completed") {
            return task.completed && matchesSearch;
        }

        if (currentFilter === "pending") {
            return !task.completed && matchesSearch;
        }

        return matchesSearch;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = "task-text";

        if (task.completed) {
            span.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const doneButton = document.createElement("button");
        doneButton.textContent = task.completed ? "Undo" : "Done";
        doneButton.onclick = () => toggleTask(task.id);

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editTask(task.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(task.id);

        actions.append(doneButton, editButton, deleteButton);
        li.append(span, actions);
        list.appendChild(li);
    });

    document.getElementById("taskCount").textContent =
        `Total: ${tasks.length} | Completed: ${tasks.filter(t => t.completed).length} | Pending: ${tasks.filter(t => !t.completed).length}`;
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    displayTasks();
}

function editTask(id) {
    const task = tasks.find(task => task.id === id);
    const updatedTask = prompt("Edit your task", task.text);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        task.text = updatedTask.trim();
        displayTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    displayTasks();
}

function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    displayTasks();
}

displayTasks();
