//adding new tasks
const tasks = [];   

function addTask(taskName, category, deadline, status) {
    const task = {
        taskName: taskName,
        category: category,
        deadline: deadline,

        status: status
    };
    tasks.push(task);
}

let taskList = document.getElementById("taskList");

//take input from the user and add it to the task list
function addTaskFromInput() {
    let taskNameInput = document.getElementById("taskNameInput").value;
    let categoryInput = document.getElementById("categoryInput").value;
    let deadlineInput = document.getElementById("deadlineInput").value;
    let statusInput = document.getElementById("statusInput").value;

    addTask(taskNameInput, categoryInput, deadlineInput, statusInput);
    renderTasks();
}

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

function renderTasks() {
    taskList.innerHTML = ""; // Clear existing list 

    tasks.forEach((task, index) => {
        checkOverdue(task); // auto-update overdue tasks

        let li = document.createElement("li");

        // Create status dropdown
        let statusSelect = document.createElement("select");
        ["In Progress", "Completed", "Pending", "Overdue"].forEach(optionText => {
            let option = document.createElement("option");
            option.value = optionText;
            option.textContent = optionText;
            if (task.status === optionText) option.selected = true;
            statusSelect.appendChild(option);
        });

        // When user changes status
        statusSelect.addEventListener("change", function () {
            task.status = this.value;
            renderTasks(); // refresh UI
        });

        li.textContent = `Task: ${task.taskName}, Category: ${task.category}, Deadline: ${task.deadline}, Status: `;
        li.appendChild(statusSelect);

        taskList.appendChild(li);
    });
}

renderTasks();

document.getElementById("addTaskButton").addEventListener("click", function() {
    addTaskFromInput();
    clearInputFields();
});