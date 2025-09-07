import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import React from "react";

const TaskItem = ({
  item,
  editId,
  editText,
  setEditText,
  toggleComplete,
  handleEdit,
  handleSaveEdit,
  deleteTask,
}) => {
  return (
    <View style={styles.taskItem}>
      {editId === item.id ? (
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 10 }]}
          value={editText}
          onChangeText={setEditText}
        />
      ) : (
        <TouchableOpacity
          onPress={() => toggleComplete(item.id)}
          style={{ flex: 1 }}
        >
          <Text
            style={[styles.taskText, item.completed && styles.completedText]}
          >
            {item.text}
          </Text>
        </TouchableOpacity>
      )}

      {editId === item.id ? (
        <TouchableOpacity onPress={() => handleSaveEdit(item.id)}>
          <AntDesign name="check" size={24} color="green" />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={() => handleEdit(item)}>
          <FontAwesome6 name="edit" size={24} color="black" />
        </TouchableOpacity>
      )}

      <TouchableOpacity onPress={() => deleteTask(item.id)}>
        <AntDesign name="delete" size={24} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default TaskItem;

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginVertical: 5,
    backgroundColor: "#e8f6f7",
    borderRadius: 8,
  },
  taskText: {
    fontSize: 16,
    color: "#333",
  },
  completedText: { textDecorationLine: "line-through", color: "#888" },
});
