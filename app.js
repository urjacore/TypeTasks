import { addTask, completeTask, filterByStatus } from "./model.js";
let tasks = [];
let currentFilter = "all";
const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("title");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const filterButtons = [
    {
        button: document.getElementById("filter-all"),
        status: "all"
    },
    {
        button: document.getElementById("filter-todo"),
        status: "todo"
    },
    {
        button: document.getElementById("filter-progress"),
        status: "in-progress"
    },
    {
        button: document.getElementById("filter-done"),
        status: "done"
    }
];
function renderTasks() {
    taskList.replaceChildren();
    const visibleTasks = currentFilter === "all"
        ? tasks
        : filterByStatus(tasks, currentFilter);
    emptyMessage.hidden = visibleTasks.length > 0;
    filterButtons.forEach(({ button, status }) => {
        button.setAttribute("aria-pressed", String(currentFilter === status));
    });
    visibleTasks.forEach((task) => {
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
taskForm.addEventListener("submit", (event) => {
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
