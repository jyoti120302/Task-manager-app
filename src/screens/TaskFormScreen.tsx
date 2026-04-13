import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { useMemo, useState } from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { RootStackParamList } from "../types/navigation";
import { TaskFormValues, TaskItem } from "../types/task";
import { formatDate } from "../utils/date";

type TaskFormScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, "TaskForm">;
  route: RouteProp<RootStackParamList, "TaskForm">;
  existingTask?: TaskItem;
  onCreateTask: (values: TaskFormValues) => void;
  onUpdateTask: (taskId: string, values: TaskFormValues) => void;
};

const CATEGORY_OPTIONS = ["Work", "Personal", "Learning", "Shopping", "General"];

export function TaskFormScreen({
  navigation,
  route,
  existingTask,
  onCreateTask,
  onUpdateTask,
}: TaskFormScreenProps) {
  const isEditMode = Boolean(route.params?.taskId && existingTask);
  const [title, setTitle] = useState(existingTask?.title ?? "");
  const [description, setDescription] = useState(existingTask?.description ?? "");
  const [category, setCategory] = useState(existingTask?.category ?? "General");
  const [dueDate, setDueDate] = useState<Date>(
    existingTask ? new Date(existingTask.dueDate) : new Date()
  );
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState("");

  const titleText = useMemo(() => (isEditMode ? "Edit Task" : "Add Task"), [isEditMode]);

  const onDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }
    if (event.type === "set" && selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    setError("");

    const values: TaskFormValues = {
      title: title.trim(),
      description: description.trim(),
      category,
      dueDate: dueDate.toISOString(),
    };

    if (isEditMode && route.params?.taskId) {
      onUpdateTask(route.params.taskId, values);
    } else {
      onCreateTask(values);
    }
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>{titleText}</Text>

      <Text style={styles.label}>Title</Text>
      <TextInput value={title} onChangeText={setTitle} style={styles.input} />

      <Text style={styles.label}>Description</Text>
      <TextInput
        value={description}
        onChangeText={setDescription}
        style={[styles.input, styles.multilineInput]}
        multiline
      />

      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryWrap}>
        {CATEGORY_OPTIONS.map((option) => (
          <Pressable
            key={option}
            onPress={() => setCategory(option)}
            style={[styles.categoryPill, option === category ? styles.activeCategory : undefined]}
          >
            <Text style={option === category ? styles.activeCategoryText : styles.categoryText}>
              {option}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Due Date</Text>
      <Pressable style={styles.dateButton} onPress={() => setShowPicker(true)}>
        <Text>{formatDate(dueDate.toISOString())}</Text>
      </Pressable>

      {showPicker ? (
        <DateTimePicker value={dueDate} mode="date" display="default" onChange={onDateChange} />
      ) : null}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveText}>{isEditMode ? "Save Changes" : "Create Task"}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  content: {
    padding: 16,
    gap: 8,
  },
  heading: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 8,
    color: "#111827",
  },
  label: {
    marginTop: 6,
    color: "#374151",
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  multilineInput: {
    minHeight: 90,
    textAlignVertical: "top",
  },
  categoryWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryPill: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "#ffffff",
  },
  activeCategory: {
    backgroundColor: "#111827",
    borderColor: "#111827",
  },
  categoryText: {
    color: "#374151",
  },
  activeCategoryText: {
    color: "#ffffff",
  },
  dateButton: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  error: {
    color: "#dc2626",
  },
  saveButton: {
    marginTop: 12,
    backgroundColor: "#2563eb",
    borderRadius: 10,
    alignItems: "center",
    paddingVertical: 12,
  },
  saveText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
