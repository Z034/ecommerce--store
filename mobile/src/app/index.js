import { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { fetchProducts, getErrorMessage } from "../api";
import { imageSource } from "../config";

function ProductCard({ item }) {
  const router = useRouter();
  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/product/${item._id}`)}
    >
      <View style={styles.frame}>
        <Image
          source={imageSource(item.image || item.imageUrl || item.img)}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
      {item.artist ? (
        <Text style={styles.artist} numberOfLines={1}>{item.artist}</Text>
      ) : null}
      <Text style={styles.price}>${item.price}</Text>
    </Pressable>
  );
}

export default function ProductsScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#f5c451" />
        <Text style={styles.muted}>Loading paintings...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={() => load()}>
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item._id}
      numColumns={2}
      columnWrapperStyle={{ gap: 12 }}
      contentContainerStyle={{ padding: 12, gap: 12 }}
      renderItem={({ item }) => <ProductCard item={item} />}
      refreshing={refreshing}
      onRefresh={() => load(true)}
      ListEmptyComponent={<Text style={styles.muted}>No paintings found.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 12 },
  muted: { color: "#9fb0d9", textAlign: "center" },
  error: { color: "#ff8080", textAlign: "center", fontSize: 15 },
  button: { backgroundColor: "#f5c451", paddingHorizontal: 24, paddingVertical: 10, borderRadius: 8 },
  buttonText: { color: "#0b1437", fontWeight: "bold" },
  card: { flex: 1, backgroundColor: "#13204f", borderRadius: 10, padding: 10 },
  frame: { borderWidth: 3, borderColor: "#c9a24a", padding: 3, marginBottom: 8, backgroundColor: "#000" },
  image: { width: "100%", aspectRatio: 1 },
  name: { color: "#fff", fontWeight: "bold", fontSize: 14 },
  artist: { color: "#9fb0d9", fontSize: 12, marginTop: 2 },
  price: { color: "#f5c451", fontWeight: "bold", marginTop: 4 },
});