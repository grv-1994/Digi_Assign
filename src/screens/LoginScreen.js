import { useNavigation } from "@react-navigation/native";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../Redux/Slice/authSlice";
import { setName } from "../Redux/Slice/authSlice";


const LoginScreen = () => {

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }
    dispatch(setName(username));
    await AsyncStorage.setItem("username", username);
    await AsyncStorage.setItem("login_flag", "true");

    navigation.replace("DrawerNavigator");

    dispatch(
      loginUser({
        username: username,
        password: password.toString()
      })
    );

  };

  // Navigate after successful login
  useEffect(() => {

    if (isAuthenticated) {
      navigation.replace("HomeTabs");
    }

  }, [isAuthenticated]);

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue</Text>
      </View>

      <View style={styles.form}>

        <TextInput
          placeholder="Username"
          placeholderTextColor={"grey"}
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor={"grey"}
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.loginBtn}
          onPress={handleLogin}
        >

          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginText}>Login</Text>
          )}

        </TouchableOpacity>

        {error && (
          <Text style={{ color: "red", textAlign: "center", marginTop: 10 }}>
            {error}
          </Text>
        )}

        {/* <TouchableOpacity>
          <Text style={styles.forgot}>Forgot Password?</Text>
        </TouchableOpacity> */}

      </View>

    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    paddingHorizontal: 25
  },

  header: {
    marginBottom: 40
  },

  title: {
    fontSize: 28,
    fontWeight: "bold"
  },

  subtitle: {
    fontSize: 16,
    color: "gray",
    marginTop: 5
  },

  form: {
    width: "100%"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    color: "black",
    borderRadius: 8,
    padding: 14,
    marginBottom: 15,
    fontSize: 16
  },

  loginBtn: {
    backgroundColor: "#4A90E2",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10
  },

  loginText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  },

  forgot: {
    textAlign: "center",
    marginTop: 15,
    color: "#4A90E2"
  }

});