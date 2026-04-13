import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useMemo, useState } from "react";
import { Alert, ActivityIndicator, StyleSheet, View } from "react-native";
import { StatusFilter } from "./src/components/FilterBar";
import { HomeScreen } from "./src/screens/HomeScreen";
import { TaskDetailScreen } from "./src/screens/TaskDetailScreen";
import { TaskFormScreen } from "./src/screens/TaskFormScreen";
import { fetchInitialTasks } from "./src/services/todoService";
import { loadUserTasks, saveUserTasks } from "./src/storage/taskStorage";
import { RootStackParamList } from "./src/types/navigation";
import { TaskFormValues, TaskItem, TaskStatus } from "./src/types/task";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [apiTasks, setApiTasks] = useState<TaskItem[]>([]);
  const [userTasks, setUserTasks] = useState<TaskItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState("All categories");

  useEffect(() => {
    async function bootstrap() {
      try {
        const [api, storedUsers] = await Promise.all([
          fetchInitialTasks(),
          loadUserTasks(),
        ]);
        setApiTasks(api);
        setUserTasks(storedUsers);
      } catch (error) {
        Alert.alert("Initialization failed", "Could not load tasks.");
      } finally {
        setIsLoading(false);
      }
    }

    bootstrap();
  }, []);

  const allTasks = useMemo(() => [...userTasks, ...apiTasks], [userTasks, apiTasks]);

  const categories = useMemo(() => {
    return Array.from(new Set(allTasks.map((task) => task.category))).sort();
  }, [allTasks]);

  const filteredTasks = useMemo(() => {
    return allTasks.filter((task) => {
      const matchesQuery = task.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesStatus = statusFilter === "all" || task.status === statusFilter;
      const matchesCategory =
        categoryFilter === "All categories" || task.category === categoryFilter;

      return matchesQuery && matchesStatus && matchesCategory;
    });
  }, [allTasks, searchQuery, statusFilter, categoryFilter]);

  const persistUserTasks = async (nextUserTasks: TaskItem[]) => {
    setUserTasks(nextUserTasks);
    await saveUserTasks(nextUserTasks);
  };

  const toggleTaskStatus = async (taskId: string) => {
    const updateStatus = (task: TaskItem): TaskItem => {
      const nextStatus: TaskStatus =
        task.status === "completed" ? "pending" : "completed";
      return { ...task, status: nextStatus };
    };

    const userTarget = userTasks.find((task) => task.id === taskId);
    if (userTarget) {
      const nextUserTasks = userTasks.map((task) =>
        task.id === taskId ? updateStatus(task) : task
      );
      await persistUserTasks(nextUserTasks);
      return;
    }

    setApiTasks((prev) => prev.map((task) => (task.id === taskId ? updateStatus(task) : task)));
  };

  const createTask = async (values: TaskFormValues) => {
    const newTask: TaskItem = {
      id: `user-${Date.now()}`,
      title: values.title,
      description: values.description,
      category: values.category,
      dueDate: values.dueDate,
      status: "pending",
      source: "user",
    };

    await persistUserTasks([newTask, ...userTasks]);
  };

  const updateTask = async (taskId: string, values: TaskFormValues) => {
    const nextUserTasks = userTasks.map((task) =>
      task.id === taskId ? { ...task, ...values } : task
    );
    await persistUserTasks(nextUserTasks);
  };

  const deleteTask = async (taskId: string) => {
    const nextUserTasks = userTasks.filter((task) => task.id !== taskId);
    await persistUserTasks(nextUserTasks);
  };

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator>
        <Stack.Screen name="Home" options={{ title: "Task Manager" }}>
          {(screenProps) => (
            <HomeScreen
              {...screenProps}
              tasks={filteredTasks}
              searchQuery={searchQuery}
              onChangeSearchQuery={setSearchQuery}
              statusFilter={statusFilter}
              onChangeStatusFilter={setStatusFilter}
              categoryFilter={categoryFilter}
              onChangeCategoryFilter={setCategoryFilter}
              categories={categories}
              onToggleStatus={toggleTaskStatus}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="TaskDetails" options={{ title: "Task Details" }}>
          {(screenProps) => {
            const task = allTasks.find((item) => item.id === screenProps.route.params.taskId);
            return (
              <TaskDetailScreen
                {...screenProps}
                task={task}
                onDeleteTask={deleteTask}
                onToggleStatus={toggleTaskStatus}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="TaskForm" options={{ title: "Task Form" }}>
          {(screenProps) => {
            const taskId = screenProps.route.params?.taskId;
            const existingTask = userTasks.find((task) => task.id === taskId);
            return (
              <TaskFormScreen
                {...screenProps}
                existingTask={existingTask}
                onCreateTask={createTask}
                onUpdateTask={updateTask}
              />
            );
          }}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9fafb",
  },
});
