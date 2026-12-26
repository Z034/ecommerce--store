import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { Card, Divider, Eyebrow, GoldButton, OutlineButton, ScreenTitle } from "../components";
import { useAuth } from "../AuthContext";
import { colors, fonts } from "../theme";
import { heroSource } from "../utils";

function Banner({ label }) {
  return (
    <View style={{ height: 140 }}>
      <Image source={heroSource} style={StyleSheet.absoluteFill} resizeMode="cover" />
      <LinearGradient
        colors={["transparent", colors.card]}
        style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80 }}
      />
      <View style={s.pill}>
        <MaterialCommunityIcons name="star-four-points-outline" size={16} color={colors.gold} />
        <Text style={s.pillText}>{label}</Text>
      </View>
    </View>
  );
}

function LinkRow({ icon, title, text, onPress }) {
  return (
    <Pressable style={s.linkRow} onPress={onPress}>
      <View style={s.linkIcon}>
        <Feather name={icon} size={20} color={colors.gold} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.linkTitle}>{title}</Text>
        <Text style={s.linkText}>{text}</Text>
      </View>
      <Feather name="arrow-right" size={18} color={colors.gold} />
    </Pressable>
  );
}

export default function Profile() {
  const router = useRouter();
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <ScrollView
        style={{ backgroundColor: colors.bg }}
        contentContainerStyle={{ padding: 20, gap: 22 }}
      >
        <ScreenTitle
          eyebrow="Your Starry Gallery"
          title="Profile"
          subtitle="A place for the art you love."
        />
        <Card>
          <Banner label="WELCOME TO STARRY" />
          <View style={{ padding: 20, gap: 10 }}>
            <Text style={s.big}>Make it yours.</Text>
            <Text style={s.text}>
              Sign in to try the collector experience and jump back to the pieces you've saved.
            </Text>
          </View>
        </Card>
        <GoldButton label="Sign in" onPress={() => router.push("/login")} />
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 20, gap: 22 }}
    >
      <ScreenTitle
        eyebrow="Your Starry Gallery"
        title="Profile"
        subtitle="Pick up where you left off."
      />
      <Card>
        <Banner label="COLLECTOR ACCOUNT" />
        <View style={s.userRow}>
          <View style={s.avatar}>
            <Feather name="user" size={24} color={colors.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={s.userName}>{user.name || "Collector"}</Text>
            <Text style={s.userEmail}>{user.email}</Text>
          </View>
        </View>
      </Card>

      <Eyebrow>Pick up where you left off</Eyebrow>
      <Card style={{ marginTop: -10 }}>
        <LinkRow
          icon="heart"
          title="Saved artworks"
          text="Revisit the pieces you've saved."
          onPress={() => router.navigate("/saved")}
        />
        <Divider />
        <LinkRow
          icon="shopping-bag"
          title="Shopping bag"
          text="Review the artwork in your bag."
          onPress={() => router.navigate("/cart")}
        />
      </Card>

      <OutlineButton label="Sign out" icon="log-out" onPress={logout} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  pill: {
    position: "absolute",
    left: 16,
    bottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: colors.goldDeep,
    backgroundColor: "rgba(5,19,41,0.7)",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  pillText: {
    color: colors.gold,
    fontFamily: fonts.sansMedium,
    fontSize: 11,
    letterSpacing: 1.5,
  },
  big: { color: colors.cream, fontFamily: fonts.serif, fontSize: 40, lineHeight: 42 },
  text: { color: colors.text, fontFamily: fonts.sans, fontSize: 15, lineHeight: 22 },
  userRow: { flexDirection: "row", alignItems: "center", gap: 14, padding: 18 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: colors.goldDeep,
    backgroundColor: colors.bar,
    alignItems: "center",
    justifyContent: "center",
  },
  userName: { color: colors.cream, fontFamily: fonts.serif, fontSize: 24 },
  userEmail: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13 },
  linkRow: { flexDirection: "row", alignItems: "center", gap: 14, padding: 14 },
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.pill,
    alignItems: "center",
    justifyContent: "center",
  },
  linkTitle: { color: colors.cream, fontFamily: fonts.serif, fontSize: 21 },
  linkText: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13 },
});