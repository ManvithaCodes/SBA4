//adding new tasks
const tasks = [];   
//create an array to hold all tasks
//function to add a new task to the array
function addTask(taskName, category, deadline, status) {
    const task = {
        taskName: taskName,
        category: category,
        deadline: deadline,
        status: status
    };
    tasks.push(task);
}
//addTask("visit Chicago Office", "Work", "2026-05-01", "In Progress");
//addTask("Buy Milk", "Personal", "2026-06-30", "Not Started");
//addTask("visit ninas school", "School", "2027-07-05", "Not Started"); 
console.log(tasks);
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
//function to clear the input fields after adding a task
function clearInputFields() {
    document.getElementById("taskNameInput").value = "";
    document.getElementById("categoryInput").value = "";    
    document.getElementById("deadlineInput").value = "";        
    document.getElementById("statusInput").value = "";
}


//function to render the task list in the HTML

function renderTasks() {
    taskList.innerHTML = ""; // Clear existing list 
    for (let i = 0; i < tasks.length; i++) {
        let li = document.createElement("li");
        li.textContent = `Task: ${tasks[i].taskName}, Category: ${tasks[i].category}, Deadline: ${tasks[i].deadline}, Status: ${tasks[i].status}`;
        taskList.appendChild(li);
    }       
}
renderTasks();  
//event listener for the "Add Task" button to call the addTaskFromInput function when clicked
document.getElementById("addTaskButton").addEventListener("click", function() {
    addTaskFromInput();
    clearInputFields();
});
