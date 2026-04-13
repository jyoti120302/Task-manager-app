import { Pressable, StyleSheet, Switch, Text, View } from "react-native";
import { TaskItem } from "../types/task";
import { formatDate } from "../utils/date";

type TaskCardProps = {
  task: TaskItem;
  onToggleStatus: (taskId: string) => void;
  onPress: (taskId: string) => void;
};

export function TaskCard({ task, onToggleStatus, onPress }: TaskCardProps) {
  return (
    <Pressable style={styles.card} onPress={() => onPress(task.id)}>
      <View style={styles.topRow}>
        <Text
          style={[
            styles.title,
            task.status === "completed" ? styles.completedTitle : undefined,
          ]}
        >
          {task.title}
        </Text>
        <Switch
          value={task.status === "completed"}
          onValueChange={() => onToggleStatus(task.id)}
        />
      </View>

      <Text style={styles.meta}>Category: {task.category}</Text>
      <Text style={styles.meta}>Due: {formatDate(task.dueDate)}</Text>
      <Text style={styles.sourceLabel}>
        {task.source === "api" ? "API task" : "Your task"}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e8e8e8",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    flex: 1,
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#6b7280",
  },
  meta: {
    color: "#374151",
    marginBottom: 3,
  },
  sourceLabel: {
    marginTop: 4,
    color: "#6b7280",
    fontSize: 12,
  },
});
