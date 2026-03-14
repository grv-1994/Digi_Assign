import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AuthNavigator from "./AuthNavigator";
import GuestNavigator from "./GuestNavigator";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, ActivityIndicator, View, Image, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Provider } from "react-redux";
import { store } from "../Redux/store";
import DashboardScreen from "../screens/DashboardScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";
import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
import DrawerNavigator from "./DrawerNavigator";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

export default function RootNavigator() {

  const Stack = createNativeStackNavigator();

  const [isLoggedIn, setIsLoggedIn] = useState(null);

  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = async () => {
    try {

      const token = await AsyncStorage.getItem("login_flag");

      if (token === "true") {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }

    } catch (error) {
      console.log("AsyncStorage error:", error);
      setIsLoggedIn(false);
    }
  };

  const CustomLabel = ({ label, image }) => {
    return (
      <View style={styles.row}>
        <Text style={styles.text}>{label}</Text>

        <Image
          source={image}
          style={styles.icon}
        />
      </View>
    );
  };

  // Show loader while checking storage
  if (isLoggedIn === null) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <NavigationContainer>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <Provider store={store}>
          {/* {isLoggedIn ? <AuthNavigator /> : <GuestNavigator />}

          <Stack.Navigator>
            <Stack.Screen
              name="Dashboard"
              component={DashboardScreen}
            />

            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailsScreen}
            />

          </Stack.Navigator> */}


          <Stack.Navigator
            initialRouteName={isLoggedIn ? "DrawerNavigator" : "Welcome"}
            screenOptions={{
              headerShown: false,
              animation: 'none',
              animationEnabled: false,
              gestureEnabled: true
            }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} />

            <Stack.Screen name="Login" component={LoginScreen} />

            <Stack.Screen name="DashboardScreen" component={DashboardScreen} />

            <Stack.Screen name="ProductDetailsScreen" component={ProductDetailsScreen} />

            <Stack.Screen name="DrawerNavigator" component={DrawerNavigator} options={{
              drawerIcon: () => (
                <Image
                  source={{ uri: "https://cdn-icons-png.freepik.com/512/4520/4520364.png" }}
                  style={{ width: 30, height: 30 }}
                />
              )
            }} />

          </Stack.Navigator>
        </Provider>
      </SafeAreaView>
    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    // backgroundColor: Platform.OS == 'ios' ? Color.mainColorOrange : 'transparent', // Background color for the SafeArea
  },
  container: {
    flex: 1,
    backgroundColor: "white"
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    backgroundColor: "red"
  },

  text: {
    fontSize: 16
  },

  icon: {
    width: 22,
    height: 22
  }

});