import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Header";
import FilterTabs from "../components/FilterTabs";
import InputBar from "../components/InputBar";
import TaskItem from "../components/TaskItem";
import { useTasks } from "../hooks/useTasks";

const TodoScreen = ({ navigation }) => {
  const [task, setTask] = useState("");
  const [username, setUsername] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    (async () => {
      const userData = await AsyncStorage.getItem("user");
      if (userData) {
        const { username } = JSON.parse(userData);
        setUsername(username);
      }
    })();
  }, []);

  const [allTask, setAllTask] = useTasks(username);

  const addTask = () => {
    if (!task.trim()) return;
    const newTask = { id: Date.now().toString(), text: task, completed: false };
    setAllTask([...allTask, newTask]);
    setTask("");
  };

  const toggleComplete = (id) =>
    setAllTask(allTask.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));

  const deleteTask = (id) => setAllTask(allTask.filter((t) => t.id !== id));

  const handleEdit = (item) => {
    setEditId(item.id);
    setEditText(item.text);
  };

  const handleSaveEdit = (id) => {
    setAllTask(allTask.map((t) => (t.id === id ? { ...t, text: editText } : t)));
    setEditId(null);
    setEditText("");
  };

  const logout = async () => {
    await AsyncStorage.removeItem("user");
    navigation.replace("LoginScreen");
  };

  const filteredTasks = allTask.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  if (!username) return null; // loading state

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <Header />
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout ({username})</Text>
        </TouchableOpacity>

        <FilterTabs filter={filter} setFilter={setFilter} />

        <View style={styles.todoList}>
          {filteredTasks.length === 0 ? (
            <Text style={styles.emptyText}>No tasks yet. Add one!</Text>
          ) : (
            <FlatList
              data={[...filteredTasks].reverse()}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TaskItem
                  item={item}
                  editId={editId}
                  editText={editText}
                  setEditText={setEditText}
                  toggleComplete={toggleComplete}
                  handleEdit={handleEdit}
                  handleSaveEdit={handleSaveEdit}
                  deleteTask={deleteTask}
                />
              )}
            />
          )}
        </View>

        <InputBar task={task} setTask={setTask} AddTask={addTask} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default TodoScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  todoList: { flex: 1, marginTop: 10, paddingHorizontal: 10 },
  emptyText: { textAlign: "center", marginTop: 50, color: "#888", fontSize: 16 },
  logoutButton: { alignSelf: "flex-end", margin: 10, padding: 8, backgroundColor: "#ff4d4d", borderRadius: 8 },
  logoutText: { color: "#fff", fontWeight: "600" },
});
