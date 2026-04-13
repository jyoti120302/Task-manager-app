import { TaskItem } from "../types/task";

const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=12";

type ApiTodo = {
  id: number;
  title: string;
  completed: boolean;
};

export async function fetchInitialTasks(): Promise<TaskItem[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("Unable to fetch initial tasks");
  }

  const todos: ApiTodo[] = await response.json();
  const now = new Date();

  return todos.map((todo, index) => {
    const dueDate = new Date(now);
    dueDate.setDate(now.getDate() + index + 1);

    return {
      id: `api-${todo.id}`,
      title: todo.title,
      description: "Imported from JSONPlaceholder",
      category: "General",
      dueDate: dueDate.toISOString(),
      status: todo.completed ? "completed" : "pending",
      source: "api",
    };
  });
}
