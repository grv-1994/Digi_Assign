import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import TabNavigator from "./TabNavigator";
import ProfileScreen from "../screens/ProfileScreen";
import CustomDrawerContent from "./CustomDrawerContent";
import { Image, StyleSheet, Text, View } from "react-native";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {

  return (
    <Drawer.Navigator>

      <Drawer.Screen
        name="HomeTabs"
        component={TabNavigator}
      />

      <Drawer.Screen
        name="Profile"
        component={ProfileScreen}
      />

    </Drawer.Navigator>

  );
}