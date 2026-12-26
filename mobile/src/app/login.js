import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { GoldButton, ScreenTitle } from "../components";
import { useAuth } from "../AuthContext";
import { getErrorMessage } from "../api";
import { colors, fonts } from "../theme";

export default function LoginScreen() {
  const { user, login, register } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // once signed in, leave this screen
  useEffect(() => {
    if (user) router.canGoBack() ? router.back() : router.replace("/");
  }, [user]);

  const submit = async () => {
    setError(null);
    if (!email || !password || (mode === "register" && !name)) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      if (mode === "login") await login(email.trim(), password);
      else await register(name.trim(), email.trim(), password);
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  const isLogin = mode === "login";

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: 20, gap: 16 }}
      keyboardShouldPersistTaps="handled"
    >
      <ScreenTitle
        eyebrow="Your Starry Gallery"
        title={isLogin ? "Welcome back" : "Create account"}
        subtitle={
          isLogin
            ? "Sign in to see your collector account."
            : "Join to save pieces and review your bag."
        }
      />

      <View style={{ gap: 12, marginTop: 8 }}>
        {!isLogin && (
          <TextInput
            style={s.input}
            placeholder="Name"
            placeholderTextColor={colors.muted}
            value={name}
            onChangeText={setName}
          />
        )}
        <TextInput
          style={s.input}
          placeholder="Email"
          placeholderTextColor={colors.muted}
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={s.input}
          placeholder="Password"
          placeholderTextColor={colors.muted}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      {error ? <Text style={s.error}>{error}</Text> : null}

      <GoldButton label={isLogin ? "Sign in" : "Register"} onPress={submit} loading={loading} />

      <Pressable
        onPress={() => {
          setError(null);
          setMode(isLogin ? "register" : "login");
        }}
      >
        <Text style={s.link}>
          {isLogin ? "No account yet? Register" : "Already have an account? Sign in"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    color: colors.cream,
    fontFamily: fonts.sans,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  error: { color: colors.danger, fontFamily: fonts.sans, fontSize: 14 },
  link: {
    color: colors.muted,
    fontFamily: fonts.sans,
    fontSize: 14,
    textAlign: "center",
    marginTop: 4,
  },
});