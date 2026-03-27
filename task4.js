
const tasks = [];

// Add a new task
function addTask(taskName, category, deadline, status) {
    const task = {
        taskName: taskName,
        category: category,
        deadline: deadline,
        status: status
    };
    //pushing task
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
    // Filter by category if not "All"
    if (selectedCategory !== "All") {
        tasksToDisplay = tasksToDisplay.filter(task => task.category === selectedCategory);
    }
    // Filter by status if not "All"
    if (selectedStatus !== "All") {
        tasksToDisplay = tasksToDisplay.filter(task => task.status === selectedStatus);
    }
    // Check overdue status for displayed tasks
    tasksToDisplay.forEach(task => {
        checkOverdue(task);

        let li = document.createElement("li");
        // Creating status dropdown
        let statusSelect = document.createElement("select");
        ["In Progress", "Completed", "Pending", "Overdue"].forEach(optionText => {
            let option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            // Set the current status as selected
            if (task.status === optionText) option.selected = true;
            statusSelect.appendChild(option);
        });
        // Update task status on change
        statusSelect.addEventListener("change", function () {
            task.status = this.value;
            renderTasks();
        });
        // Display task details
        li.textContent = `Task: ${task.taskName}, Category: ${task.category}, Deadline: ${task.deadline}, Status: `;
        // Append status dropdown to the task item
        li.appendChild(statusSelect);
        // Append task to the list
        taskList.appendChild(li);
    });
}
// Initial render
renderTasks();

// Button event
document.getElementById("addTaskButton").addEventListener("click", function () {
    addTaskFromInput();
    clearInputFields();
});

// Filter events
categoryFilter.addEventListener("change", renderTasks);
statusFilter.addEventListener("change", renderTasks);