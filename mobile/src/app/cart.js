import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { Card, Divider, EmptyState, Frame, GoldButton, ScreenTitle } from "../components";
import { useAuth } from "../AuthContext";
import { useCart } from "../CartContext";
import { colors, fonts } from "../theme";
import { formatPrice } from "../utils";

export default function Bag() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, changeQty, removeFromCart, total } = useCart();

  const review = () => {
    // reviewing an order requires an account
    if (!user) router.push("/login");
    else router.push("/checkout");
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 20, gap: 22 }}
    >
      <ScreenTitle
        eyebrow="Your selection"
        title="Shopping bag"
        subtitle="A place for the pieces you're ready to bring home."
      />

      {items.length === 0 ? (
        <EmptyState
          icon="shopping-bag"
          title="Your bag is empty"
          text="Explore the gallery to find an original that feels right for your space."
          buttonLabel="Browse artworks"
          onPress={() => router.navigate("/")}
        />
      ) : (
        <>
          <Card>
            {items.map((item, i) => (
              <View key={item.product._id}>
                {i > 0 ? <Divider /> : null}
                <View style={s.row}>
                  <Frame product={item.product} style={{ width: 66 }} />
                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={s.name} numberOfLines={2}>
                      {item.product.name}
                    </Text>
                    <Text style={s.price}>{formatPrice(item.product.price * item.qty)}</Text>
                    <View style={s.qtyRow}>
                      <Pressable style={s.qtyBtn} onPress={() => changeQty(item.product._id, -1)}>
                        <Text style={s.qtyText}>-</Text>
                      </Pressable>
                      <Text style={s.qty}>{item.qty}</Text>
                      <Pressable style={s.qtyBtn} onPress={() => changeQty(item.product._id, 1)}>
                        <Text style={s.qtyText}>+</Text>
                      </Pressable>
                      <Pressable onPress={() => removeFromCart(item.product._id)}>
                        <Text style={s.remove}>Remove</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              </View>
            ))}
            <Divider />
            <View style={s.totalRow}>
              <Text style={s.totalLabel}>Subtotal</Text>
              <Text style={s.totalValue}>{formatPrice(total)}</Text>
            </View>
          </Card>

          <GoldButton label="Review order" icon="arrow-right" onPress={review} />
        </>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: "row", gap: 14, padding: 14, alignItems: "center" },
  name: { color: colors.cream, fontFamily: fonts.serif, fontSize: 24, lineHeight: 26 },
  price: { color: colors.gold, fontFamily: fonts.sansMedium, fontSize: 14 },
  qtyRow: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 6 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bar,
    alignItems: "center",
    justifyContent: "center",
  },
  qtyText: { color: colors.gold, fontFamily: fonts.sansBold, fontSize: 16 },
  qty: { color: colors.cream, fontFamily: fonts.sansMedium, fontSize: 15 },
  remove: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13, marginLeft: 6 },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  totalLabel: { color: colors.cream, fontFamily: fonts.sans, fontSize: 15 },
  totalValue: { color: colors.gold, fontFamily: fonts.serifBold, fontSize: 24 },
});