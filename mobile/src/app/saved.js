import { FlatList, StyleSheet, View, useWindowDimensions } from "react-native";
import { useRouter } from "expo-router";
import { ArtCard, EmptyState, ScreenTitle } from "../components";
import { useFavorites } from "../FavoritesContext";
import { useProducts } from "../ProductsContext";
import { colors } from "../theme";

export default function Saved() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { products } = useProducts();
  const { ids } = useFavorites();

  // same card size whether there is one saved piece or many
  const cardWidth = (width - 40 - 14) / 2;

  const saved = products.filter((p) => ids.includes(p._id));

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
        keyExtractor={(p) => p._id}
        numColumns={2}
        columnWrapperStyle={{ gap: 14 }}
        contentContainerStyle={{ padding: 20, gap: 22 }}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <ArtCard
            product={item}
            width={cardWidth}
            onPress={() => router.push(`/product/${item._id}`)}
          />
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({ screen: { flex: 1, backgroundColor: colors.bg } });