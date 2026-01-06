import { createTask } from "./features/tasks.js";
import {
  addTask,
  removeTask,
  toggleTaskCompletion,
  getAllTasks
} from "./core/store.js";
import { renderTaskList } from "./ui/render.js";

// DOM elements
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

// Initial render
renderTaskList(getAllTasks());

// Add task
addBtn.addEventListener("click", () => {
  const title = input.value.trim();
  if (!title) return;

  const task = createTask(title);
  console.log("Created Task:", task);
  addTask(task);

  input.value = "";
  renderTaskList(getAllTasks());
});

// Event delegation for toggle & delete
taskList.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const taskId = li.dataset.id;

  // Delete
  if (event.target.dataset.action === "delete") {
    removeTask(taskId);
    renderTaskList(getAllTasks());
    return;
  }

  // Toggle checkbox
  if (event.target.type === "checkbox") {
    toggleTaskCompletion(taskId);
    renderTaskList(getAllTasks());
  }
});
