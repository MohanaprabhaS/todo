# Ex03 To-Do List using JavaScript
## Date: 9.12.26

## AIM
To create a To-do Application with all features using JavaScript.

## ALGORITHM
### STEP 1
Build the HTML structure (index.html).

### STEP 2
Style the App (style.css).

### STEP 3
Plan the features the To-Do App should have.

### STEP 4
Create a To-do application using Javascript.

### STEP 5
Add functionalities.

### STEP 6
Test the App.

### STEP 7
Open the HTML file in a browser to check layout and functionality.

### STEP 8
Fix styling issues and refine content placement.

### STEP 9
Deploy the website.

### STEP 10
Upload to GitHub Pages for free hosting.

## PROGRAM
index.html
```

<!DOCTYPE html>
<html>
<head>
    <title>Todo Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="main">
        <h1>My Todo List</h1>
        <p class="subtitle">Organize your daily tasks easily</p>

        <div class="todo-box">

            <div class="input-area">
                <input type="text" id="taskInput" placeholder="Enter your task">
                <button onclick="addTask()">Add</button>
            </div>

            <input type="text" id="searchInput" placeholder="Search tasks..." oninput="displayTasks()">

            <div class="filters">
                <button onclick="filterTasks('all')">All</button>
                <button onclick="filterTasks('pending')">Pending</button>
                <button onclick="filterTasks('completed')">Completed</button>
            </div>

            <ul id="taskList"></ul>

            <p id="taskCount">Total tasks: 0</p>

            <button class="clear" onclick="clearCompleted()">Clear Completed</button>

        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
```

style.css
```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f1eafa;
}

.main {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 30px 15px;
}

h1 {
    color: #76558f;
    font-size: 32px;
    margin-bottom: 8px;
}

.subtitle {
    color: #8e75a2;
    margin-bottom: 22px;
}

.todo-box {
    background: white;
    width: 420px;
    padding: 25px;
    border-radius: 18px;
    box-shadow: 0 5px 20px rgba(100, 70, 130, 0.15);
}

.input-area {
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
}

input {
    width: 100%;
    padding: 12px;
    border: 1px solid #d9c8e8;
    border-radius: 8px;
    outline: none;
    font-size: 14px;
}

button {
    border: none;
    background: #9572b0;
    color: white;
    padding: 11px 15px;
    border-radius: 8px;
    cursor: pointer;
}

button:hover {
    background: #76558f;
}

.filters {
    display: flex;
    gap: 8px;
    margin: 15px 0;
}

.filters button {
    flex: 1;
}

#taskList {
    list-style: none;
}

#taskList li {
    background: #f4edfa;
    color: #604777;
    padding: 12px;
    margin-bottom: 10px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    overflow-wrap: anywhere;
}

.task-text {
    flex: 1;
}

.completed {
    text-decoration: line-through;
    opacity: 0.6;
}

.actions {
    display: flex;
    gap: 5px;
}

.actions button {
    padding: 7px 9px;
    font-size: 12px;
}

#taskCount {
    color: #76558f;
    margin: 15px 0;
    text-align: center;
}

.clear {
    width: 100%;
    background: #eee5f6;
    color: #604777;
}

.clear:hover {
    background: #dfcdeb;
}

@media (max-width: 450px) {
    .todo-box {
        width: 100%;
    }
}
```

script.js
```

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
```

## OUTPUT
![alt text](todo.png)


## RESULT
The program for creating To-do list using JavaScript is executed successfully.