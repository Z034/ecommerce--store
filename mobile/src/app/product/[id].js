import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { fetchProducts, getErrorMessage } from "../../api";
import { productImage } from "../../config";
import { useCart } from "../../CartContext";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const all = await fetchProducts();
        const found = all.find((p) => p._id === id);
        if (!found) throw new Error("Painting not found.");
        setProduct(found);
      } catch (e) {
        setError(e.message === "Painting not found." ? e.message : getErrorMessage(e));
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#f5c451" />
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <View style={styles.frame}>
        <Image source={productImage(product)} style={styles.image} resizeMode="cover" />
      </View>
      <Text style={styles.name}>{product.name}</Text>
      {product.artist ? <Text style={styles.artist}>{product.artist}</Text> : null}
      {product.category ? <Text style={styles.category}>{product.category}</Text> : null}
      <Text style={styles.price}>${product.price}</Text>
      {product.description ? <Text style={styles.desc}>{product.description}</Text> : null}

      <Pressable
        style={styles.button}
        onPress={() => {
          addToCart(product);
          Alert.alert("Added", `${product.name} was added to your cart.`);
        }}
      >
        <Text style={styles.buttonText}>Add to cart</Text>
      </Pressable>
      <Pressable style={styles.buttonOutline} onPress={() => router.push("/cart")}>
        <Text style={styles.buttonOutlineText}>Go to cart</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  error: { color: "#ff8080", textAlign: "center" },
  frame: { borderWidth: 6, borderColor: "#c9a24a", padding: 4, backgroundColor: "#000" },
  image: { width: "100%", aspectRatio: 1 },
  name: { color: "#fff", fontSize: 24, fontWeight: "bold", marginTop: 16 },
  artist: { color: "#9fb0d9", fontSize: 16, marginTop: 4 },
  category: { color: "#9fb0d9", fontSize: 13, marginTop: 2 },
  price: { color: "#f5c451", fontSize: 22, fontWeight: "bold", marginTop: 10 },
  desc: { color: "#d6def5", fontSize: 15, lineHeight: 22, marginTop: 12 },
  button: { backgroundColor: "#f5c451", padding: 14, borderRadius: 10, alignItems: "center", marginTop: 20 },
  buttonText: { color: "#0b1437", fontWeight: "bold", fontSize: 16 },
  buttonOutline: { borderWidth: 2, borderColor: "#f5c451", padding: 12, borderRadius: 10, alignItems: "center", marginTop: 10 },
  buttonOutlineText: { color: "#f5c451", fontWeight: "bold", fontSize: 16 },
});