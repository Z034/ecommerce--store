import { Link, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { AuthProvider, useAuth } from "../AuthContext";
import { CartProvider, useCart } from "../CartContext";

function AccountButton() {
  const { user } = useAuth();
  return (
    <Link
      href="/login"
      style={{ color: "#f5c451", fontWeight: "bold", fontSize: 16, marginRight: 16 }}
    >
      {user ? "Account" : "Login"}
    </Link>
  );
}

function CartButton() {
  const { count } = useCart();
  return (
    <Link
      href="/cart"
      style={{ color: "#f5c451", fontWeight: "bold", fontSize: 16 }}
    >
      Cart ({count})
    </Link>
  );
}

function HeaderButtons() {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <AccountButton />
      <CartButton />
    </View>
  );
}

export default function Layout() {
  return (
    <AuthProvider>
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
            options={{ title: "Starry Gallery", headerRight: () => <HeaderButtons /> }}
          />
          <Stack.Screen name="product/[id]" options={{ title: "Painting" }} />
          <Stack.Screen name="cart" options={{ title: "Your Cart" }} />
          <Stack.Screen name="login" options={{ title: "Account" }} />
        </Stack>
      </CartProvider>
    </AuthProvider>
  );
}