import {
  addTask,
  completeTask,
  filterByStatus
} from "./model.js";

import type {
  Task,
  TaskStatus
} from "./model.js";

type Filter = "all" | TaskStatus;

let tasks: Task[] = [];
let currentFilter: Filter = "all";

const taskForm =
  document.getElementById("taskForm") as HTMLFormElement;

const titleInput =
  document.getElementById("title") as HTMLInputElement;

const taskList =
  document.getElementById("taskList") as HTMLUListElement;

const emptyMessage =
  document.getElementById("emptyMessage") as HTMLParagraphElement;

const filterButtons: {
  button: HTMLButtonElement;
  status: Filter;
}[] = [
  {
    button: document.getElementById("filter-all") as HTMLButtonElement,
    status: "all"
  },
  {
    button: document.getElementById("filter-todo") as HTMLButtonElement,
    status: "todo"
  },
  {
    button: document.getElementById("filter-progress") as HTMLButtonElement,
    status: "in-progress"
  },
  {
    button: document.getElementById("filter-done") as HTMLButtonElement,
    status: "done"
  }
];

function renderTasks(): void {
  taskList.replaceChildren();

  const visibleTasks: Task[] =
    currentFilter === "all"
      ? tasks
      : filterByStatus(tasks, currentFilter);

  emptyMessage.hidden = visibleTasks.length > 0;

  filterButtons.forEach(({ button, status }) => {
    button.setAttribute(
      "aria-pressed",
      String(currentFilter === status)
    );
  });

  visibleTasks.forEach((task: Task) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = task.status;

    actions.appendChild(badge);

    if (task.status !== "done") {
      const completeBtn = document.createElement("button");

      completeBtn.type = "button";
      completeBtn.textContent = "Complete";

      completeBtn.addEventListener("click", () => {
        tasks = completeTask(tasks, task.id);
        renderTasks();
      });

      actions.appendChild(completeBtn);
    }

    li.appendChild(title);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  const title = titleInput.value.trim();

  if (title === "") {
    return;
  }

  tasks = addTask(tasks, title);

  titleInput.value = "";
  currentFilter = "all";

  renderTasks();
  titleInput.focus();
});

filterButtons.forEach(({ button, status }) => {
  button.addEventListener("click", () => {
    currentFilter = status;
    renderTasks();
  });
});

renderTasks();