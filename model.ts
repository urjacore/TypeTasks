export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

export function addTask(tasks: Task[], title: string): Task[] {
  const nextId = tasks.reduce(
    (maxId, task) => Math.max(maxId, task.id),
    0
  ) + 1;

  const newTask: Task = {
    id: nextId,
    title: title,
    status: "todo"
  };

  return [...tasks, newTask];
}

export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id
      ? { ...task, status: "done" }
      : task
  );
}

export function filterByStatus(
  tasks: Task[],
  status: TaskStatus
): Task[] {
  return tasks.filter((task) => task.status === status);
}

export function countByStatus(
  tasks: Task[],
  status: TaskStatus
): number {
  return tasks.filter((task) => task.status === status).length;
}
