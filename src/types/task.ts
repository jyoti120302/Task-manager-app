export type TaskStatus = "completed" | "pending";

export type TaskSource = "api" | "user";

export type TaskItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  dueDate: string;
  status: TaskStatus;
  source: TaskSource;
};

export type TaskFormValues = {
  title: string;
  description: string;
  category: string;
  dueDate: string;
};
