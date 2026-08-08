const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const form = document.getElementById("task-form");

const clearButton = document.getElementById("clear-completed");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// --- Event wiring ---
form.addEventListener("submit", handleAddTask);
list.addEventListener("click", handleListClick);
clearButton.addEventListener("click", clearCompletedTasks);

// --- Load saved tasks ---
renderTasks();


// --- Event handlers---
function handleAddTask(event) {
  event.preventDefault();

  const taskText = getInputValue();

  if (!taskText) return;

const newTask = {
  text: taskText,
  completed: false
};

tasks.push(newTask);

saveTasks();

renderTasks();

clearInput();
}


// --- Click handling ---
function handleListClick(event) {
  const clickedElement = event.target;


  // Delete task
if (clickedElement.classList.contains("delete-btn")) {
  const li = clickedElement.closest("li");
  const taskText = li.querySelector(".task-text").textContent;

  tasks = tasks.filter(task => task.text !== taskText);

  li.remove();

  saveTasks();
}



// Complete task
if (clickedElement.classList.contains("checkbox")) {
  const li = clickedElement.closest("li");
  const taskText = li.querySelector(".task-text").textContent;

  li.classList.toggle("completed");

  const task = tasks.find(task => task.text === taskText);

  if (task) {
    task.completed = clickedElement.checked;
    saveTasks();
  }
}

}

function clearCompletedTasks() {
  tasks = tasks.filter(task => !task.completed);

  saveTasks();

  renderTasks();
}




// --- Storage functions ---

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// --- Helper functions ---
function renderTasks() {
  list.innerHTML = "";

  tasks.forEach(task => {
    const taskItem = createTaskElement(task);
    addTaskToList(taskItem);
  });
}

function createTaskElement(task) {

  const li = document.createElement("li");

  li.innerHTML = `
    <div class="task-left">
    <input type="checkbox" class="checkbox" ${task.completed ? "checked" : ""}>
      <span class="task-text">${task.text}</span>
    </div>

    <button class="delete-btn">❌</button>
  `;

  if (task.completed) {
  li.classList.add("completed");
}

return li;
}


// --- Add to page ---
function addTaskToList(taskElement) {
  list.appendChild(taskElement);
}

// --- Get input ---
function getInputValue() {
  return input.value.trim();
}


// --- Clear input ---
function clearInput() {
  input.value = "";
}