// ===================================
// 1. SELECT ELEMENTS
// ===================================

const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const taskMessage = document.getElementById("taskMessage");
const clearCompletedButton = document.getElementById("clearCompleted");
const filterButtons = document.querySelector(".filters");


// ===================================
// 2. APPLICATION DATA
// ===================================

const STORAGE_KEY = "javascriptTodoTasks";

let tasks = [];

let currentFilter = "all";


// ===================================
// 3. LOAD TASKS FROM LOCAL STORAGE
// ===================================

function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];

    tasks = Array.isArray(parsedTasks)
      ? parsedTasks.filter((task) =>
          task &&
          typeof task.id === "string" &&
          typeof task.text === "string" &&
          typeof task.completed === "boolean"
        )
      : [];

  } catch (error) {
    console.error("Could not load tasks:", error);
    tasks = [];
  }
}


// ===================================
// 4. SAVE TASKS
// ===================================

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Could not save tasks:", error);
    taskMessage.textContent = "Unable to save tasks in this browser.";
  }
}


// ===================================
// 5. ADD NEW TASK
// ===================================

function addTask(text) {
  const newTask = {
    id: crypto.randomUUID(),
    text: text,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  renderTasks();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = taskInput.value.trim();

  if (text === "") {
    taskMessage.textContent = "Please enter a task.";
    return;
  }

  addTask(text);

  taskInput.value = "";
  taskInput.focus();
});


// ===================================
// 6. TOGGLE TASK COMPLETION
// ===================================

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed
      };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}


// ===================================
// 7. DELETE TASK
// ===================================

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);

  saveTasks();
  renderTasks();
}


// ===================================
// 8. FILTER TASKS
// ===================================

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

filterButtons.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");

  if (!button) return;

  currentFilter = button.dataset.filter;

  document.querySelectorAll(".filter").forEach((filter) => {
    filter.classList.toggle("active", filter === button);
  });

  renderTasks();
});


// ===================================
// 9. CLEAR COMPLETED TASKS
// ===================================

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);

  saveTasks();
  renderTasks();
});


// ===================================
// 10. DISPLAY TASKS
// ===================================

function renderTasks() {
  taskList.replaceChildren();

  const filteredTasks = getFilteredTasks();

  filteredTasks.forEach((task) => {
    const listItem = document.createElement("li");
    listItem.className = "task-item";

    if (task.completed) {
      listItem.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Complete ${task.text}`);

    checkbox.addEventListener("change", () => {
      toggleTask(task.id);
    });

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      deleteTask(task.id);
    });

    listItem.append(checkbox, text, deleteButton);

    taskList.appendChild(listItem);
  });

  updateStatistics();
}


// ===================================
// 11. UPDATE STATISTICS
// ===================================

function updateStatistics() {
  const completed = tasks.filter((task) => task.completed).length;

  const active = tasks.length - completed;

  totalTasks.textContent = tasks.length;
  activeTasks.textContent = active;
  completedTasks.textContent = completed;

  if (tasks.length === 0) {
    taskMessage.textContent = "No tasks yet. Add your first task!";
  } else if (filteredTasksAreEmpty()) {
    taskMessage.textContent = "No tasks match this filter.";
  } else {
    taskMessage.textContent = `${active} task(s) remaining.`;
  }
}

function filteredTasksAreEmpty() {
  return getFilteredTasks().length === 0;
}


// ===================================
// 12. INITIALIZE APPLICATION
// ===================================

loadTasks();
renderTasks();