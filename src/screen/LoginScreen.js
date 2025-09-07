import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // ✅ Dummy users
  const users = [
    { username: "admin", password: "1234" },
    { username: "sanny", password: "1111" },
    { username: "ram", password: "2222" },
    { username: "shyam", password: "3333" },
    { username: "guest", password: "0000" },
  ];

  const handleLogin = async () => {
    const cleanUsername = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (cleanUsername === "" || cleanPassword === "") {
      Alert.alert("Error", "Please enter username & password");
      return;
    }

    // ✅ Find user in dummy list
    const matchedUser = users.find(
      (user) =>
        user.username.toLowerCase() === cleanUsername &&
        user.password === cleanPassword
    );

    if (matchedUser) {
      // ✅ Save user in AsyncStorage
      await AsyncStorage.setItem(
        "user",
        JSON.stringify({ username: matchedUser.username })
      );

      navigation.replace("TodoScreen"); // ✅ Go to TodoScreen
    } else {
      Alert.alert("Login Failed", "Invalid username or password");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"  // 👈 Prevent auto-capitalization
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        autoCapitalize="none"  // 👈 Prevent auto-capitalization
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 30, color: "#077c8c" },
  input: {
    width: "100%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#077c8c",
    padding: 14,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
});
