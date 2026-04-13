import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../types/navigation";
import { TaskItem } from "../types/task";
import { formatDate } from "../utils/date";

type TaskDetailScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "TaskDetails">;
  route: RouteProp<RootStackParamList, "TaskDetails">;
  task?: TaskItem;
  onDeleteTask: (taskId: string) => void;
  onToggleStatus: (taskId: string) => void;
};

export function TaskDetailScreen({
  navigation,
  route,
  task,
  onDeleteTask,
  onToggleStatus,
}: TaskDetailScreenProps) {
  if (!task) {
    return (
      <View style={styles.container}>
        <Text>Task not found.</Text>
      </View>
    );
  }

  const isUserTask = task.source === "user";

  const handleDelete = () => {
    Alert.alert("Delete task", "Are you sure you want to delete this task?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          onDeleteTask(route.params.taskId);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.meta}>Category: {task.category}</Text>
      <Text style={styles.meta}>Due: {formatDate(task.dueDate)}</Text>
      <Text style={styles.meta}>Status: {task.status}</Text>
      <Text style={styles.description}>{task.description || "No description provided."}</Text>

      <Pressable style={styles.secondaryButton} onPress={() => onToggleStatus(task.id)}>
        <Text style={styles.secondaryButtonText}>
          Mark as {task.status === "completed" ? "pending" : "completed"}
        </Text>
      </Pressable>

      <Pressable
        style={[styles.secondaryButton, !isUserTask ? styles.disabledButton : undefined]}
        disabled={!isUserTask}
        onPress={() => navigation.navigate("TaskForm", { taskId: task.id })}
      >
        <Text style={styles.secondaryButtonText}>Edit Task</Text>
      </Pressable>

      <Pressable
        style={[styles.deleteButton, !isUserTask ? styles.disabledButton : undefined]}
        disabled={!isUserTask}
        onPress={handleDelete}
      >
        <Text style={styles.deleteButtonText}>Delete Task</Text>
      </Pressable>

      {!isUserTask ? (
        <Text style={styles.note}>Imported API tasks are read-only for edit/delete.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 10,
  },
  meta: {
    color: "#374151",
    marginBottom: 6,
  },
  description: {
    marginTop: 12,
    color: "#111827",
    lineHeight: 20,
    marginBottom: 22,
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#111827",
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 11,
    marginBottom: 10,
  },
  secondaryButtonText: {
    color: "#111827",
    fontWeight: "600",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 11,
    marginBottom: 8,
  },
  deleteButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
  disabledButton: {
    opacity: 0.45,
  },
  note: {
    color: "#6b7280",
    marginTop: 8,
  },
});
