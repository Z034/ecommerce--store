import { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../AuthContext";
import { getErrorMessage } from "../api";

export default function LoginScreen() {
  const { user, login, register, logout } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Signed in</Text>
        <Text style={styles.muted}>{user.name || user.email}</Text>
        <Pressable
          style={styles.button}
          onPress={async () => {
            await logout();
            router.back();
          }}
        >
          <Text style={styles.buttonText}>Log out</Text>
        </Pressable>
      </View>
    );
  }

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
      router.back();
    } catch (e) {
      setError(getErrorMessage(e));
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{mode === "login" ? "Log in" : "Create account"}</Text>

      {mode === "register" && (
        <TextInput style={styles.input} placeholder="Name" placeholderTextColor="#7d8bb5"
          value={name} onChangeText={setName} />
      )}
      <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#7d8bb5"
        autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#7d8bb5"
        secureTextEntry value={password} onChangeText={setPassword} />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable style={styles.button} onPress={submit} disabled={loading}>
        {loading ? <ActivityIndicator color="#0b1437" /> : (
          <Text style={styles.buttonText}>{mode === "login" ? "Log in" : "Register"}</Text>
        )}
      </Pressable>

      <Pressable onPress={() => { setError(null); setMode(mode === "login" ? "register" : "login"); }}>
        <Text style={styles.link}>
          {mode === "login" ? "No account? Register" : "Already have an account? Log in"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", gap: 12 },
  title: { color: "#f5c451", fontSize: 26, fontWeight: "bold", marginBottom: 8 },
  muted: { color: "#9fb0d9", fontSize: 16 },
  input: { backgroundColor: "#13204f", color: "#fff", borderRadius: 8, padding: 12, fontSize: 16 },
  error: { color: "#ff8080" },
  button: { backgroundColor: "#f5c451", padding: 14, borderRadius: 10, alignItems: "center", marginTop: 4 },
  buttonText: { color: "#0b1437", fontWeight: "bold", fontSize: 16 },
  link: { color: "#9fb0d9", textAlign: "center", marginTop: 8 },
});