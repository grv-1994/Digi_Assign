import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  Image,
  StyleSheet,
  TouchableOpacity,
  TextInput
} from "react-native";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolation
} from "react-native-reanimated";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../Redux/Slice/productSlice";
import { useNavigation } from "@react-navigation/native";

const DashboardScreen = () => {

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const { productList, loading, error } = useSelector(
    (state) => state.products
  );

  // const username = useSelector((state) => state.auth.username);

  const [username, setusername] = useState(null);

  useEffect(() => {
    UserName();
  }, []);

  const UserName = async() => {
    try {
      var name  =  await AsyncStorage.getItem("username");
      console.log("name", name);
      
      setusername(name);
    } catch (error) {
      console.log(error);
    }
  } 

  const scrollY = useSharedValue(0);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    }
  });

  // Greeting animation
  const greetingStyle = useAnimatedStyle(() => {

    const opacity = interpolate(
      scrollY.value,
      [0, 80],
      [1, 0],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollY.value,
      [0, 80],
      [0, -40],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }]
    };
  });

  // Search animation
  const searchStyle = useAnimatedStyle(() => {

    const opacity = interpolate(
      scrollY.value,
      [0, 80],
      [0, 1],
      Extrapolation.CLAMP
    );

    const translateY = interpolate(
      scrollY.value,
      [40, 120],
      [40, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateY }]
    };
  });

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("ProductDetailsScreen", {
            id: item.id
          })
        }
      >

        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="contain"
        />

        <View style={styles.details}>

          <Text numberOfLines={2} style={styles.title}>
            {item.title}
          </Text>

          <Text style={styles.category}>
            {item.category}
          </Text>

          <View style={styles.row}>

            <Text style={styles.price}>
              ₹ {item.price}
            </Text>

            <View style={styles.ratingBox}>
              <Text style={styles.rating}>
                ⭐ {item.rating.rate}
              </Text>

              <Text style={styles.count}>
                ({item.rating.count})
              </Text>
            </View>

          </View>

        </View>

      </TouchableOpacity>
    );
  };

  return (
    <View style={{ flex: 1 }}>

      {/* Greeting */}
      <Animated.View style={[styles.greetingContainer, greetingStyle]}>
        <Text style={styles.greeting}>
          Hi, {username}
        </Text>
      </Animated.View>

      {/* Search Bar */}
      <Animated.View style={[styles.searchContainer, searchStyle]}>
        <TextInput
          placeholder="Search products..."
          placeholderTextColor={"black"}
          style={styles.searchInput}
        />
      </Animated.View>

      {/* Product List */}
      <Animated.FlatList
        data={productList}
        keyExtractor={(item) => item.id.toString()}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        renderItem={renderItem}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: 80 }}
      />
    </View>
  );
};

export default DashboardScreen;


const styles = StyleSheet.create({

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 12,
    padding: 10,
    elevation: 3
  },

  image: {
    width: 80,
    height: 80
  },

  details: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "space-between"
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333"
  },

  category: {
    fontSize: 12,
    color: "gray",
    marginTop: 4
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2ecc71"
  },

  ratingBox: {
    flexDirection: "row",
    alignItems: "center"
  },

  rating: {
    fontSize: 13
  },

  count: {
    fontSize: 12,
    color: "gray",
    marginLeft: 4
  },

  greetingContainer: {
    position: "absolute",
    top: 30,
    left: 16,
    zIndex: 10
  },

  greeting: {
    fontSize: 26,
    fontWeight: "bold"
  },

  searchContainer: {
    position: "absolute",
    top: 30,
    left: 16,
    right: 16,
    zIndex: 10
  },

  searchInput: {
    backgroundColor: "#fff",
    color: "black",
    padding: 12,
    borderRadius: 10,
    elevation: 3
  },

});