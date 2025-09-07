import AsyncStorage from "@react-native-async-storage/async-storage";

export const getTasks = async (username) => {
  try {
    const stored = await AsyncStorage.getItem(`tasks_${username}`);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Error loading tasks:", e);
    return [];
  }
};

export const saveTasks = async (username, tasks) => {
  try {
    await AsyncStorage.setItem(`tasks_${username}`, JSON.stringify(tasks));
  } catch (e) {
    console.error("Error saving tasks:", e);
  }
};
