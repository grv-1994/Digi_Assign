import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  TouchableOpacity
} from "react-native";
import { useNavigation } from "@react-navigation/native";


const ProductDetailsScreen = ({ route }) => {
  const navigation = useNavigation();

  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then(res => res.json())
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <ActivityIndicator />;
  }


  return (
    <ScrollView style={styles.container}>

      <View style={{
        width: "100%", height: 70, flexDirection: "row",
        alignItems: "center", paddingHorizontal: 20, borderWidth: 0.5, borderColor: "grey"
      }}>

        <TouchableOpacity onPress={() => {
          navigation.goBack();
        }}>
          <Text style={{ fontSize: 20, textAlign: "center" }}>←</Text>
        </TouchableOpacity>

        <Text style={{ fontSize: 20 }}>Product Details</Text>
      </View>

      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.detailsContainer}>

        <Text style={styles.category}>
          {product.category.toUpperCase()}
        </Text>

        <Text style={styles.title}>
          {product.title}
        </Text>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>
            ⭐ {product.rating.rate}
          </Text>

          <Text style={styles.ratingCount}>
            ({product.rating.count} reviews)
          </Text>
        </View>

        <Text style={styles.price}>
          ₹ {product.price}
        </Text>

        <Text style={styles.descriptionTitle}>
          Description
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>


        {/* <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Add to Cart
          </Text>
        </Pressable> */}
      </View>

    </ScrollView>
  );
};



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f5f5f5"
  },

  image: {
    width: "100%",
    height: 300,
    backgroundColor: "#fff"
  },

  detailsContainer: {
    padding: 20,
    backgroundColor: "#fff",
    marginTop: 10
  },

  category: {
    color: "gray",
    fontSize: 12,
    marginBottom: 5
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333"
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8
  },

  rating: {
    fontSize: 16
  },

  ratingCount: {
    fontSize: 13,
    color: "gray",
    marginLeft: 5
  },

  price: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2ecc71",
    marginVertical: 10
  },

  descriptionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 10
  },

  description: {
    fontSize: 14,
    color: "#555",
    marginTop: 5,
    lineHeight: 20
  },

  button: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center"
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold"
  }

});

export default ProductDetailsScreen;