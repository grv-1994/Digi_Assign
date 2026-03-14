import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

import {
  DrawerContentScrollView,
  DrawerItemList
} from "@react-navigation/drawer";

import AsyncStorage from "@react-native-async-storage/async-storage";

const CustomDrawerContent = (props) => {

  const logout = async () => {

    try {

      await AsyncStorage.clear();

      props.navigation.replace("Login");

    } catch (error) {
      console.log("Logout error:", error);
    }

  };

  return (

    <DrawerContentScrollView {...props}>

      <DrawerItemList {...props} />

      <View style={styles.logoutContainer}>

        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={logout}
        >
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </View>

    </DrawerContentScrollView>

  );
};

export default CustomDrawerContent;

const styles = StyleSheet.create({

  logoutContainer: {
    marginTop: 20,
    paddingHorizontal: 20
  },

  logoutBtn: {
    backgroundColor: "#ff4d4d",
    padding: 12,
    borderRadius: 8
  },

  logoutText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold"
  }

});