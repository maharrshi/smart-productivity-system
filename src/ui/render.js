const taskListEl = document.getElementById("task-list");

export function renderTaskList(tasks) {
  // Clear previous render
  taskListEl.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No tasks yet";
    taskListEl.appendChild(empty);
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.dataset.id = task.id;

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    // Title
    const span = document.createElement("span");
    span.textContent = task.title;

    // Completed style
    if (task.completed) {
      span.style.textDecoration = "line-through";
      span.style.opacity = "0.6";
    }

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.dataset.action = "delete";

    li.append(checkbox, span, deleteBtn);
    taskListEl.appendChild(li);
  });
}
