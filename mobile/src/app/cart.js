import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { productImage } from "../config";
import { useCart } from "../CartContext";
import { useAuth } from "../AuthContext";

export default function CartScreen() {
  const { items, changeQty, removeFromCart, clearCart, total } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  if (items.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>Your cart is empty.</Text>
        <Pressable style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Browse paintings</Text>
        </Pressable>
      </View>
    );
  }

  const checkout = () => {
    if (!user) {
      Alert.alert("Login required", "Please log in to place your order.");
      router.push("/login");
      return;
    }
    Alert.alert("Order placed", `Thank you ${user.name || ""}! Total: $${total}`);
    clearCart();
    router.back();
  };

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={items}
        keyExtractor={(i) => i.product._id}
        contentContainerStyle={{ padding: 12, gap: 10 }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={productImage(item.product)} style={styles.thumb} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name} numberOfLines={1}>
                {item.product.name}
              </Text>
              <Text style={styles.price}>${item.product.price * item.qty}</Text>
              <View style={styles.qtyRow}>
                <Pressable
                  style={styles.qtyBtn}
                  onPress={() => changeQty(item.product._id, -1)}
                >
                  <Text style={styles.qtyText}>-</Text>
                </Pressable>
                <Text style={styles.qty}>{item.qty}</Text>
                <Pressable
                  style={styles.qtyBtn}
                  onPress={() => changeQty(item.product._id, 1)}
                >
                  <Text style={styles.qtyText}>+</Text>
                </Pressable>
                <Pressable onPress={() => removeFromCart(item.product._id)}>
                  <Text style={styles.remove}>Remove</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text style={styles.total}>Total: ${total}</Text>
        <Pressable style={styles.button} onPress={checkout}>
          <Text style={styles.buttonText}>Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14 },
  muted: { color: "#9fb0d9", fontSize: 16 },
  row: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#13204f",
    borderRadius: 10,
    padding: 10,
  },
  thumb: { width: 80, height: 80, borderWidth: 2, borderColor: "#c9a24a" },
  name: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  price: { color: "#f5c451", fontWeight: "bold", marginTop: 2 },
  qtyRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 8 },
  qtyBtn: {
    backgroundColor: "#f5c451",
    width: 28,
    height: 28,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: { color: "#0b1437", fontWeight: "bold", fontSize: 16 },
  qty: { color: "#fff", fontSize: 16 },
  remove: { color: "#ff8080", marginLeft: 8 },
  footer: { padding: 16, borderTopWidth: 1, borderTopColor: "#22306a", gap: 10 },
  total: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  button: {
    backgroundColor: "#f5c451",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#0b1437", fontWeight: "bold", fontSize: 16 },
});