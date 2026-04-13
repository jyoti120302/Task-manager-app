import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";
import { TaskItem } from "../types/task";
import { FilterBar, StatusFilter } from "../components/FilterBar";
import { TaskCard } from "../components/TaskCard";

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "Home">;
  tasks: TaskItem[];
  searchQuery: string;
  onChangeSearchQuery: (value: string) => void;
  statusFilter: StatusFilter;
  onChangeStatusFilter: (value: StatusFilter) => void;
  categoryFilter: string;
  onChangeCategoryFilter: (value: string) => void;
  categories: string[];
  onToggleStatus: (taskId: string) => void;
};

export function HomeScreen({
  navigation,
  tasks,
  searchQuery,
  onChangeSearchQuery,
  statusFilter,
  onChangeStatusFilter,
  categoryFilter,
  onChangeCategoryFilter,
  categories,
  onToggleStatus,
}: HomeScreenProps) {
  return (
    <View style={styles.container}>
      <FilterBar
        searchQuery={searchQuery}
        onChangeSearchQuery={onChangeSearchQuery}
        statusFilter={statusFilter}
        onChangeStatusFilter={onChangeStatusFilter}
        categoryFilter={categoryFilter}
        onChangeCategoryFilter={onChangeCategoryFilter}
        categories={categories}
      />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onToggleStatus={onToggleStatus}
            onPress={(taskId) => navigation.navigate("TaskDetails", { taskId })}
          />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks match your filters.</Text>}
        contentContainerStyle={tasks.length === 0 ? styles.emptyContainer : undefined}
      />

      <Pressable style={styles.addButton} onPress={() => navigation.navigate("TaskForm")}>
        <Text style={styles.addButtonText}>+ Add Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 14,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  empty: {
    color: "#6b7280",
  },
  addButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  addButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
