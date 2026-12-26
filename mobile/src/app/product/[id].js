import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Divider, Eyebrow, Frame } from "../../components";
import { useCart } from "../../CartContext";
import { useFavorites } from "../../FavoritesContext";
import { useProducts } from "../../ProductsContext";
import { colors, fonts } from "../../theme";
import { formatPrice } from "../../utils";

export default function Artwork() {
  const { id } = useLocalSearchParams();
  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();
  const { toggle, isSaved } = useFavorites();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p._id === id);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  if (loading) {
    return (
      <View style={s.center}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }
  if (error || !product) {
    return (
      <View style={s.center}>
        <Text style={s.error}>{error || "Artwork not found."}</Text>
      </View>
    );
  }

  const saved = isSaved(product._id);
  const meta = [product.year, product.dimensions, product.category].filter(Boolean).join(" · ");

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 20, gap: 18, paddingBottom: 40 }}
    >
      <View style={s.stage}>
        <Frame product={product} style={{ width: "58%" }} />
      </View>

      <Eyebrow>{product.artist || "Artist"}</Eyebrow>

      <View style={{ gap: 8 }}>
        <Text style={s.title}>{product.name}</Text>
        {meta ? <Text style={s.meta}>{meta}</Text> : null}
      </View>

      <Text style={s.price}>{formatPrice(product.price)}</Text>

      <View style={{ flexDirection: "row", gap: 12 }}>
        <Pressable
          style={[s.addBtn, { flex: 1 }]}
          onPress={() => {
            addToCart(product);
            setAdded(true);
          }}
        >
          <Text style={s.addText}>{added ? "Added to bag" : "Add to bag"}</Text>
          <Feather name={added ? "check" : "shopping-bag"} size={18} color={colors.onGold} />
        </Pressable>
        <Pressable style={s.saveBtn} onPress={() => toggle(product._id)}>
          <Text style={s.saveText}>{saved ? "Saved" : "Save"}</Text>
          <Ionicons
            name={saved ? "heart" : "heart-outline"}
            size={20}
            color={saved ? colors.gold : colors.cream}
          />
        </Pressable>
      </View>

      <Divider />

      {product.description ? <Text style={s.desc}>{product.description}</Text> : null}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: colors.bg,
  },
  error: { color: colors.danger, fontFamily: fonts.sans, textAlign: "center" },
  stage: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardDeep,
    borderRadius: 16,
    paddingVertical: 36,
    alignItems: "center",
  },
  title: { color: colors.cream, fontFamily: fonts.serif, fontSize: 42, lineHeight: 44 },
  meta: { color: colors.text, fontFamily: fonts.sans, fontSize: 14 },
  price: { color: colors.gold, fontFamily: fonts.serifBold, fontSize: 30 },
  addBtn: {
    backgroundColor: colors.gold,
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  addText: { color: colors.onGold, fontFamily: fonts.sansMedium, fontSize: 15 },
  saveBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bar,
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  saveText: { color: colors.cream, fontFamily: fonts.sansMedium, fontSize: 15 },
  desc: { color: colors.text, fontFamily: fonts.sans, fontSize: 15, lineHeight: 23 },
});