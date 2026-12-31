export function addTask(tasks, title) {
    const nextId = tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
    const newTask = {
        id: nextId,
        title: title,
        status: "todo"
    };
    return [...tasks, newTask];
}
export function completeTask(tasks, id) {
    return tasks.map((task) => task.id === id
        ? { ...task, status: "done" }
        : task);
}
export function filterByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status);
}
export function countByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status).length;
}
