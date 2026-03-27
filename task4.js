// Task storage
const tasks = [];

// Add a new task
function addTask(taskName, category, deadline, status) {
    const task = {
        taskName: taskName,
        category: category,
        deadline: deadline,
        status: status
    };
    tasks.push(task);
    updateCategoryFilterOptions();
}

let taskList = document.getElementById("taskList");
let categoryFilter = document.getElementById("categoryFilter");
let statusFilter = document.getElementById("statusFilter");

// Add task from input fields
function addTaskFromInput() {
    let taskNameInput = document.getElementById("taskNameInput").value;
    let categoryInput = document.getElementById("categoryInput").value;
    let deadlineInput = document.getElementById("deadlineInput").value;
    let statusInput = document.getElementById("statusInput").value;

    addTask(taskNameInput, categoryInput, deadlineInput, statusInput);
    renderTasks();
}

// Clear input fields
function clearInputFields() {
    document.getElementById("taskNameInput").value = "";
    document.getElementById("categoryInput").value = "";
    document.getElementById("deadlineInput").value = "";
    document.getElementById("statusInput").value = "";
}

// Check if a task is overdue
function checkOverdue(task) {
    const today = new Date().toISOString().split("T")[0];
    if (task.deadline < today && task.status !== "Completed") {
        task.status = "Overdue";
    }
}

// Update category filter dropdown dynamically
function updateCategoryFilterOptions() {
    const categories = [...new Set(tasks.map(t => t.category))];

    categoryFilter.innerHTML = `<option value="All">All</option>`;
    categories.forEach(cat => {
        let option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        categoryFilter.appendChild(option);
    });
}

// Render tasks with filtering + overdue check
function renderTasks() {
    taskList.innerHTML = "";

    const selectedCategory = categoryFilter.value;
    const selectedStatus = statusFilter.value;

    let tasksToDisplay = tasks;

    if (selectedCategory !== "All") {
        tasksToDisplay = tasksToDisplay.filter(task => task.category === selectedCategory);
    }

    if (selectedStatus !== "All") {
        tasksToDisplay = tasksToDisplay.filter(task => task.status === selectedStatus);
    }

    tasksToDisplay.forEach(task => {
        checkOverdue(task);

        let li = document.createElement("li");

        let statusSelect = document.createElement("select");
        ["In Progress", "Completed", "Pending", "Overdue"].forEach(optionText => {
            let option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            if (task.status === optionText) option.selected = true;
            statusSelect.appendChild(option);
        });

        statusSelect.addEventListener("change", function () {
            task.status = this.value;
            renderTasks();
        });

        li.textContent = `Task: ${task.taskName}, Category: ${task.category}, Deadline: ${task.deadline}, Status: `;
        li.appendChild(statusSelect);

        taskList.appendChild(li);
    });
}

renderTasks();

// Button event
document.getElementById("addTaskButton").addEventListener("click", function () {
    addTaskFromInput();
    clearInputFields();
});

// Filter events
categoryFilter.addEventListener("change", renderTasks);
statusFilter.addEventListener("change", renderTasks);