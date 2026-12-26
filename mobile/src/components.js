import { ActivityIndicator, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, fonts } from "./theme";
import { artworkSource, formatPrice, pad } from "./utils";
import { useCart } from "./CartContext";

export function Frame({ product, style }) {
  return (
    <View style={[s.frameOuter, style]}>
      <View style={s.frameMid}>
        <View style={s.mat}>
          <Image source={artworkSource(product)} style={s.frameImg} resizeMode="cover" />
        </View>
      </View>
    </View>
  );
}

export function ArtCard({ product, onPress, width }) {
  return (
    <Pressable style={{ width }} onPress={onPress}>
      <View style={s.artBox}>
        <Frame product={product} style={{ width: "78%" }} />
      </View>
      <Text style={s.artTitle} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={s.artPrice}>{formatPrice(product.price)}</Text>
    </Pressable>
  );
}

export function Eyebrow({ children, style }) {
  return <Text style={[s.eyebrow, style]}>{children}</Text>;
}

export function ScreenTitle({ eyebrow, title, subtitle }) {
  return (
    <View style={{ gap: 6 }}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Text style={s.title}>{title}</Text>
      {subtitle ? <Text style={s.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

export function Card({ children, style }) {
  return <View style={[s.card, style]}>{children}</View>;
}

export function Divider() {
  return <View style={{ height: 1, backgroundColor: colors.borderSoft }} />;
}

export function GoldButton({ label, icon, onPress, loading, style }) {
  return (
    <Pressable style={[s.goldBtn, style]} onPress={onPress} disabled={loading}>
      {loading ? (
        <ActivityIndicator color={colors.onGold} />
      ) : (
        <>
          <Text style={s.goldBtnText}>{label}</Text>
          {icon ? <Feather name={icon} size={18} color={colors.onGold} /> : null}
        </>
      )}
    </Pressable>
  );
}

export function OutlineButton({ label, icon, iconLeft, onPress, style }) {
  return (
    <Pressable style={[s.outlineBtn, style]} onPress={onPress}>
      {iconLeft ? <Feather name={iconLeft} size={18} color={colors.cream} /> : null}
      <Text style={s.outlineBtnText}>{label}</Text>
      {icon ? <Feather name={icon} size={18} color={colors.gold} /> : null}
    </Pressable>
  );
}

export function EmptyState({ icon, title, text, buttonLabel, onPress }) {
  return (
    <Card style={s.empty}>
      <View style={s.emptyIcon}>
        <Feather name={icon} size={26} color={colors.gold} />
      </View>
      <Text style={s.emptyTitle}>{title}</Text>
      <Text style={s.emptyText}>{text}</Text>
      <GoldButton label={buttonLabel} icon="arrow-right" onPress={onPress} style={{ marginTop: 8 }} />
    </Card>
  );
}

export function AppHeader({ showBag }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { count } = useCart();
  return (
    <View style={[s.header, { paddingTop: insets.top + 10 }]}>
      <View style={s.brand}>
        <MaterialCommunityIcons name="star-four-points-outline" size={24} color={colors.gold} />
        <Text style={s.brandText}>Starry Gallery</Text>
      </View>
      {showBag ? (
        <Pressable onPress={() => router.navigate("/cart")} hitSlop={12}>
          <Feather name="shopping-bag" size={24} color={colors.cream} />
          {count > 0 ? (
            <View style={s.bagDot}>
              <Text style={s.bagDotText}>{count}</Text>
            </View>
          ) : null}
        </Pressable>
      ) : null}
    </View>
  );
}

export function BackHeader({ title }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  return (
    <View style={[s.header, { paddingTop: insets.top + 10 }]}>
      <Pressable
        onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
        hitSlop={12}
        style={{ width: 32 }}
      >
        <Feather name="arrow-left" size={24} color={colors.cream} />
      </Pressable>
      <Text style={s.backTitle}>{title}</Text>
      <View style={{ width: 32, alignItems: "flex-end" }}>
        <MaterialCommunityIcons name="star-four-points-outline" size={22} color={colors.gold} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  frameOuter: {
    aspectRatio: 4 / 5,
    borderWidth: 3,
    borderColor: colors.goldDeep,
    backgroundColor: colors.goldDeep,
  },
  frameMid: { flex: 1, padding: 3, backgroundColor: colors.goldLight },
  mat: { flex: 1, padding: 6, backgroundColor: colors.mat },
  frameImg: { flex: 1, width: "100%", height: "100%" },

  artBox: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardDeep,
    borderRadius: 16,
    paddingVertical: 22,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: colors.bar,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    zIndex: 2,
  },
  badgeText: { color: colors.text, fontFamily: fonts.sansMedium, fontSize: 11 },
  artTitle: {
    color: colors.cream,
    fontFamily: fonts.serif,
    fontSize: 22,
    lineHeight: 24,
    marginTop: 12,
  },
  artPrice: { color: colors.gold, fontFamily: fonts.sansMedium, fontSize: 14, marginTop: 4 },

  eyebrow: {
    color: colors.gold,
    fontFamily: fonts.sansMedium,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  title: { color: colors.cream, fontFamily: fonts.serif, fontSize: 46, lineHeight: 50 },
  subtitle: { color: colors.text, fontFamily: fonts.sans, fontSize: 15, lineHeight: 21 },

  card: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
  },

  goldBtn: {
    backgroundColor: colors.gold,
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  goldBtnText: { color: colors.onGold, fontFamily: fonts.sansMedium, fontSize: 15 },
  outlineBtn: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bar,
    borderRadius: 12,
    paddingVertical: 15,
    paddingHorizontal: 22,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  outlineBtnText: { color: colors.cream, fontFamily: fonts.sansMedium, fontSize: 15 },

  empty: { padding: 28, alignItems: "center", gap: 10 },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: colors.goldDeep,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  emptyTitle: { color: colors.cream, fontFamily: fonts.serif, fontSize: 32, textAlign: "center" },
  emptyText: {
    color: colors.text,
    fontFamily: fonts.sans,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },

  header: {
    backgroundColor: colors.bar,
    paddingHorizontal: 20,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandText: { color: colors.cream, fontFamily: fonts.serif, fontSize: 28 },
  backTitle: { color: colors.cream, fontFamily: fonts.sansMedium, fontSize: 16 },
  bagDot: {
    position: "absolute",
    top: -6,
    right: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.gold,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
  },
  bagDotText: { color: colors.onGold, fontFamily: fonts.sansBold, fontSize: 10 },
});