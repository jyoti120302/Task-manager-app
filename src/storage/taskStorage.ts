import AsyncStorage from "@react-native-async-storage/async-storage";
import { TaskItem } from "../types/task";

const STORAGE_KEY = "TASK_MANAGER_USER_TASKS";

export async function saveUserTasks(tasks: TaskItem[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export async function loadUserTasks(): Promise<TaskItem[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  const parsed = JSON.parse(raw) as TaskItem[];
  return parsed.filter((task) => task.source === "user");
}
