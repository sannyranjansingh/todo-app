import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
} from "react-native";
import React, { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "@expo/vector-icons/AntDesign";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";

const App = () => {
  const [task, setTask] = useState("");
  const [allTask, setAllTak] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all"); // NEW

  // Load tasks from storage
  useEffect(() => {
    const loadTask = async () => {
      try {
        const storeStask = await AsyncStorage.getItem("allTask");
        if (storeStask) setAllTak(JSON.parse(storeStask));
      } catch (err) {
        console.log("Error loading tasks:", err);
      }
    };
    loadTask();
  }, []);

  // Save tasks
  useEffect(() => {
    AsyncStorage.setItem("allTask", JSON.stringify(allTask));
  }, [allTask]);

  const AddTask = () => {
    if (task.trim().length === 0) return;

    const newTask = {
      id: Date.now().toString(),
      text: task,
      completed: false,
    };

    setAllTak([...allTask, newTask]);
    setTask("");
    Keyboard.dismiss();
  };

  const toggleComplete = (id) => {
    const updatedTask = allTask.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setAllTak(updatedTask);
  };

  const deleteTask = (id) => {
    const updatedTask = allTask.filter((item) => item.id !== id);
    setAllTak(updatedTask);
  };

  const handleEdit = (item) => {
    console.log(item.id);
    setEditId(item.id);
    setEditText(item.text);
  };

  const handleSaveEdit = (id) => {
    const updateTask = allTask.map((item) =>
      item.id == id ? { ...item, text: editText } : item
    );

    setAllTak(updateTask);
    setEditId(null);
    setEditText("");
  };

  // Filtered tasks
  const filteredTasks = allTask.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true; // "all"
  });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Todo App</Text>
        </View>

        {/* Filter Tabs */}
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

        {/* Task List */}
        <View style={styles.todoList}>
          {filteredTasks.length === 0 ? (
            <Text style={styles.emptyText}>No tasks yet. Add one!</Text>
          ) : (
            <FlatList
              data={[...filteredTasks].reverse()}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.taskItem}>
                  {editId === item.id ? (
                    // Editing Mode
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
                        style={[
                          styles.taskText,
                          item.completed && styles.completedText,
                        ]}
                      >
                        {item.text}
                      </Text>
                    </TouchableOpacity>
                  )}

                  {editId === item.id ? (
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => handleSaveEdit(item.id)}
                    >
                      <AntDesign name="check" size={24} color="green" />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity
                      style={styles.deleteButton}
                      onPress={() => handleEdit(item)}
                    >
                      <Text style={styles.deleteText}>
                        <FontAwesome6 name="edit" size={24} color="black" />
                      </Text>
                    </TouchableOpacity>
                  )}

                  <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => deleteTask(item.id)}
                  >
                    <Text style={styles.deleteText}>
                      <AntDesign name="delete" size={24} color="black" />
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            />
          )}
        </View>

        {/* Input Section */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Write your task..."
            placeholderTextColor="#999"
            value={task}
            onChangeText={setTask}
          />
          <TouchableOpacity style={styles.addButton} onPress={AddTask}>
            <Text style={styles.buttonText}>Add</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "#077c8c",
    paddingVertical: 20,
    alignItems: "center",
  },
  headerText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
  },
  todoList: {
    flex: 1,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    flex: 1,
    backgroundColor: "#f1f1f1",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    fontSize: 16,
    marginRight: 10,
  },
  addButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: "#077c8c",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  taskItem: {
    flexDirection: "row",
    justifyContent: "space-between",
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
  completedText: {
    textDecorationLine: "line-through",
    color: "#888",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    color: "#888",
    fontSize: 16,
  },
  deleteButton: {
    padding: 5,
    // backgroundColor: "#ff4d4d",
    borderRadius: 5,
    marginLeft: 10,
  },
  deleteText: {
    color: "#fff",
    fontSize: 14,
  },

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
