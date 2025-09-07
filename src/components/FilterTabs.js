import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";

const FilterTabs = ({filter, setFilter}) => {
  return (
    <View style={styles.filterContainer}>
      {["all", "completed", "pending"].map((type) => (
        <TouchableOpacity
          key={type}
          style={[
            styles.filterButton,
            filter === type && styles.activeFilterButton,
          ]}
          onPress={() => setFilter(type)}
        >
          <Text
            style={[
              styles.filterText,
              filter === type && styles.activeFilterText,
            ]}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default FilterTabs;

const styles = StyleSheet.create({
filterContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
    paddingHorizontal: 10,
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 20,
    backgroundColor: "#e6e6e6",
  },
  activeFilterButton: {
    backgroundColor: "#077c8c",
  },
  filterText: {
    fontSize: 14,
    color: "#333",
  },
  activeFilterText: {
    color: "#fff",
    fontWeight: "600",
  },
});
