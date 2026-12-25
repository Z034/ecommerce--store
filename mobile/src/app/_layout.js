import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text } from "react-native";
import { CartProvider, useCart } from "../CartContext";

function CartButton() {
  const { count } = useCart();
  return (
    <Link href="/cart" style={{ color: "#f5c451", fontWeight: "bold", fontSize: 16 }}>
      Cart ({count})
    </Link>
  );
}

export default function Layout() {
  return (
    <CartProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#0b1437" },
          headerTintColor: "#f5c451",
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: "#0b1437" },
        }}
      >
        <Stack.Screen
          name="index"
          options={{ title: "Starry Gallery", headerRight: () => <CartButton /> }}
        />
        <Stack.Screen name="product/[id]" options={{ title: "Painting" }} />
        <Stack.Screen name="cart" options={{ title: "Your Cart" }} />
      </Stack>
    </CartProvider>
  );
}