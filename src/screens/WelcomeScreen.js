import { useNavigation } from "@react-navigation/native";
import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";


export default function WelcomeScreen() {

  const navigation = useNavigation();

  useEffect(() => {
    setTimeout(() => {
      navigation.replace("Login");
    }, 3000);
  }, []);

  return (
    <View style={styles.container}>

      <Image
        source={{ uri: "https://www.digiflux.io/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FDigiflux_LOGO.e9f2c756.png&w=384&q=75" }}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* <Text style={styles.title}>My App</Text>

      <Text style={styles.subtitle}>Welcome to the application</Text> */}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },

  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginTop: 10,
  },

});
