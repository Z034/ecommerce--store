import { FlatList, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";
import { ArtCard, EmptyState, ScreenTitle } from "../components";
import { useFavorites } from "../FavoritesContext";
import { useProducts } from "../ProductsContext";
import { colors } from "../theme";

export default function Saved() {
  const router = useRouter();
  const { products } = useProducts();
  const { ids } = useFavorites();

  const saved = products
    .map((p, index) => ({ product: p, number: index + 1 }))
    .filter((x) => ids.includes(x.product._id));

  const header = (
    <View style={{ gap: 22, marginBottom: 22 }}>
      <ScreenTitle
        eyebrow="Your collection"
        title="Saved artworks"
        subtitle="Keep the pieces you love in one place."
      />
      {saved.length === 0 ? (
        <EmptyState
          icon="heart"
          title="No saved pieces yet"
          text="Tap the heart on an artwork to come back to it later."
          buttonLabel="Browse artworks"
          onPress={() => router.navigate("/")}
        />
      ) : null}
    </View>
  );

  return (
    <View style={s.screen}>
      <FlatList
        data={saved}
        keyExtractor={(x) => x.product._id}
        numColumns={2}
        columnWrapperStyle={{ gap: 14 }}
        contentContainerStyle={{ padding: 20, gap: 22 }}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <ArtCard
            product={item.product}
            number={item.number}
            onPress={() => router.push(`/product/${item.product._id}`)}
          />
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.bg } });