import { View, Text, StyleSheet, TouchableOpacity, Animated, Easing } from "react-native";
import { useEffect, useRef } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const Header = () => {
//   const slideAnim = useRef(new Animated.Value(-100)).current; 
//   useEffect(() => {
//     Animated.timing(slideAnim, {
//       toValue: 0,
//       duration: 600,
//       easing: Easing.out(Easing.exp),
//       useNativeDriver: true,
//     }).start();
//   }, []);  

  return (
    <View style={styles.header}>
      <TouchableOpacity activeOpacity={0.7}>
        <Entypo name="menu" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.headerText}>Todo App</Text>

      <TouchableOpacity activeOpacity={0.7}>
        <MaterialIcons name="notifications" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#077c8c",
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 5, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },
});
