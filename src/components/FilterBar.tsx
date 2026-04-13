import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

export type StatusFilter = "all" | "completed" | "pending";

type FilterBarProps = {
  searchQuery: string;
  onChangeSearchQuery: (value: string) => void;
  statusFilter: StatusFilter;
  onChangeStatusFilter: (value: StatusFilter) => void;
  categoryFilter: string;
  onChangeCategoryFilter: (value: string) => void;
  categories: string[];
};

export function FilterBar({
  searchQuery,
  onChangeSearchQuery,
  statusFilter,
  onChangeStatusFilter,
  categoryFilter,
  onChangeCategoryFilter,
  categories,
}: FilterBarProps) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        placeholder="Search by title..."
        value={searchQuery}
        onChangeText={onChangeSearchQuery}
        style={styles.search}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
        {(["all", "completed", "pending"] as const).map((value) => (
          <Pressable
            key={value}
            style={[styles.pill, statusFilter === value ? styles.activePill : undefined]}
            onPress={() => onChangeStatusFilter(value)}
          >
            <Text style={statusFilter === value ? styles.activeText : styles.text}>
              {value[0].toUpperCase() + value.slice(1)}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
        {["All categories", ...categories].map((category) => (
          <Pressable
            key={category}
            style={[
              styles.pill,
              categoryFilter === category ? styles.activePill : undefined,
            ]}
            onPress={() => onChangeCategoryFilter(category)}
          >
            <Text style={categoryFilter === category ? styles.activeText : styles.text}>
              {category}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  search: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#ffffff",
    marginBottom: 10,
  },
  row: {
    marginBottom: 8,
  },
  pill: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    backgroundColor: "#ffffff",
  },
  activePill: {
    backgroundColor: "#111827",
    borderColor: "#111827",
  },
  text: {
    color: "#374151",
  },
  activeText: {
    color: "#ffffff",
  },
});
