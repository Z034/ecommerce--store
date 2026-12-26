import { Pressable, StyleSheet, Text, View } from "react-native";
import { Tabs, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useFonts } from "expo-font";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CormorantGaramond_500Medium,
  CormorantGaramond_600SemiBold,
} from "@expo-google-fonts/cormorant-garamond";
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from "@expo-google-fonts/inter";
import { AuthProvider } from "../AuthContext";
import { CartProvider, useCart } from "../CartContext";
import { ProductsProvider } from "../ProductsContext";
import { FavoritesProvider } from "../FavoritesContext";
import { AppHeader, BackHeader } from "../components";
import { colors, fonts } from "../theme";

const TABS = [
  { name: "index", href: "/", label: "Home", icon: "home" },
  { name: "saved", href: "/saved", label: "Saved", icon: "heart" },
  { name: "cart", href: "/cart", label: "Bag", icon: "shopping-bag" },
  { name: "profile", href: "/profile", label: "Profile", icon: "user" },
];

function TabBar({ state }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { count } = useCart();
  const current = state.routes[state.index].name;

  // no tab bar on the order review and sign-in screens
  if (current === "checkout" || current === "login") return null;

  // the artwork screen belongs to Home, so Home stays highlighted
  const activeKey = current === "product/[id]" ? "index" : current;

  return (
    <View style={[s.bar, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {TABS.map((t) => {
        const focused = activeKey === t.name;
        const color = focused ? colors.gold : colors.muted;
        return (
          <Pressable key={t.name} style={s.item} onPress={() => router.navigate(t.href)}>
            <View style={[s.pill, focused && s.pillOn]}>
              <View>
                <Feather name={t.icon} size={20} color={color} />
                {t.name === "cart" && count > 0 ? <View style={s.dot} /> : null}
              </View>
              <Text style={[s.label, { color }]}>{t.label}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

function Shell() {
  return (
    <Tabs
      backBehavior="history"
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        header: ({ route }) => <AppHeader showBag={route.name === "index"} />,
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="saved" />
      <Tabs.Screen name="cart" />
      <Tabs.Screen name="profile" />
      <Tabs.Screen
        name="product/[id]"
        options={{ href: null, header: () => <BackHeader title="Artwork" /> }}
      />
      <Tabs.Screen
        name="checkout"
        options={{ href: null, header: () => <BackHeader title="Order review" /> }}
      />
      <Tabs.Screen
        name="login"
        options={{ href: null, header: () => <BackHeader title="Sign in" /> }}
      />
    </Tabs>
  );
}

export default function Layout() {
  const [loaded] = useFonts({
    CormorantGaramond_500Medium,
    CormorantGaramond_600SemiBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!loaded) return null;

  return (
    <AuthProvider>
      <ProductsProvider>
        <CartProvider>
          <FavoritesProvider>
            <StatusBar style="light" />
            <Shell />
          </FavoritesProvider>
        </CartProvider>
      </ProductsProvider>
    </AuthProvider>
  );
}

const s = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.bar,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
    paddingTop: 10,
    paddingHorizontal: 8,
  },
  item: { flex: 1, alignItems: "center" },
  pill: {
    alignItems: "center",
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  pillOn: { backgroundColor: colors.pill },
  label: { fontFamily: fonts.sansMedium, fontSize: 11 },
  dot: {
    position: "absolute",
    top: -2,
    right: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gold,
  },
});