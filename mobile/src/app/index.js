import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";
import { fetchProducts, getErrorMessage } from "../api";
import { imageSource } from "../config";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((e) => setError(getErrorMessage(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error) return <Text style={{ margin: 40 }}>{error}</Text>;

  return (
    <FlatList
      data={products}
      keyExtractor={(p) => p._id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
          <Image
            source={imageSource(item.imageUrl)}
            style={{ width: 60, height: 72, marginRight: 12 }}
          />
          <Text>
            {item.name} - {item.price} DA
          </Text>
        </View>
      )}
    />
  );
}