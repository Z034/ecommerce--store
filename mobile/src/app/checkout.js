import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Card, Divider, Eyebrow, Frame, OutlineButton, ScreenTitle } from "../components";
import { useCart } from "../CartContext";
import { colors, fonts } from "../theme";
import { formatPrice } from "../utils";

export default function Checkout() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { items, total } = useCart();

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 18 }}>
        <ScreenTitle
          eyebrow="Your selection"
          title="Review your order"
          subtitle="Review the artwork in your bag."
        />

        <Card>
          {items.map((item) => (
            <View key={item.product._id}>
              <View style={s.item}>
                <Frame product={item.product} style={{ width: 70 }} />
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={s.name} numberOfLines={2}>
                    {item.product.name}
                  </Text>
                  <Text style={s.meta}>
                    {[item.product.category, `Qty ${item.qty}`].filter(Boolean).join(" · ")}
                  </Text>
                </View>
              </View>
              <Divider />
            </View>
          ))}
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>Artwork subtotal</Text>
            <Text style={s.totalValue}>{formatPrice(total)}</Text>
          </View>
        </Card>

        <Card style={{ padding: 16, gap: 8, backgroundColor: colors.cardDeep }}>
          <Eyebrow style={{ fontSize: 10 }}>Order preview</Eyebrow>
          <Text style={s.note}>
            This is a prototype. No payment is collected and no order is placed.
          </Text>
        </Card>
      </ScrollView>

      <View style={[s.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        <OutlineButton label="Back to bag" icon="arrow-left" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  item: { flexDirection: "row", gap: 14, padding: 14, alignItems: "center" },
  name: { color: colors.cream, fontFamily: fonts.serif, fontSize: 28, lineHeight: 30 },
  meta: { color: colors.text, fontFamily: fonts.sans, fontSize: 13 },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  totalLabel: { color: colors.cream, fontFamily: fonts.sans, fontSize: 15 },
  totalValue: { color: colors.gold, fontFamily: fonts.serifBold, fontSize: 24 },
  note: { color: colors.text, fontFamily: fonts.sans, fontSize: 15, lineHeight: 22 },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.borderSoft,
    backgroundColor: colors.bar,
  },
});