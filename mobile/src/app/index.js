import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ArtCard } from "../components";
import { useProducts } from "../ProductsContext";
import { colors, fonts } from "../theme";
import { heroSource } from "../utils";

export default function Home() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { products, loading, refreshing, error, reload } = useProducts();

  const cardWidth = (width - 40 - 14) / 2;

  const header = (
    <View>
      <View style={{ height: 190 }}>
        <Image source={heroSource} style={StyleSheet.absoluteFill} resizeMode="cover" />
        <LinearGradient
          colors={["transparent", colors.bg]}
          style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 110 }}
        />
      </View>
      <View style={{ marginTop: 6, marginBottom: 26, gap: 12 }}>
        <Text style={s.hero}>For the love of something real.</Text>
        <Text style={s.sub}>Art that moves you. Masterpieces for your walls.</Text>
      </View>
    </View>
  );

  const footer = loading ? (
    <View style={s.state}>
      <ActivityIndicator size="large" color={colors.gold} />
      <Text style={s.muted}>Loading the gallery...</Text>
    </View>
  ) : error ? (
    <View style={s.state}>
      <Text style={s.error}>{error}</Text>
      <Pressable style={s.retry} onPress={() => reload()}>
        <Text style={s.retryText}>Retry</Text>
      </Pressable>
    </View>
  ) : null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <FlatList
        data={loading || error ? [] : products}
        keyExtractor={(item) => item._id}
        numColumns={2}
        columnWrapperStyle={{ gap: 14, paddingHorizontal: 20 }}
        contentContainerStyle={{ paddingBottom: 30, gap: 22 }}
        ListHeaderComponent={header}
        ListFooterComponent={footer}
        renderItem={({ item }) => (
          <ArtCard
            product={item}
            width={cardWidth}
            onPress={() => router.push(`/product/${item._id}`)}
          />
        )}
        refreshing={refreshing}
        onRefresh={() => reload(true)}
      />
    </View>
  );
}

const s = StyleSheet.create({
  hero: {
    color: colors.cream,
    fontFamily: fonts.serif,
    fontSize: 46,
    lineHeight: 48,
    paddingHorizontal: 24,
  },
  sub: {
    color: colors.text,
    fontFamily: fonts.sans,
    fontSize: 15,
    lineHeight: 21,
    paddingHorizontal: 24,
  },
  state: { alignItems: "center", gap: 12, padding: 24 },
  muted: { color: colors.muted, fontFamily: fonts.sans },
  error: { color: colors.danger, fontFamily: fonts.sans, textAlign: "center" },
  retry: { backgroundColor: colors.gold, borderRadius: 10, paddingHorizontal: 24, paddingVertical: 10 },
  retryText: { color: colors.onGold, fontFamily: fonts.sansMedium },
});