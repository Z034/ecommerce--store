import { createContext, useContext, useEffect, useState } from "react";
import * as SecureStore from "expo-secure-store";
import { loginRequest, registerRequest, setAuthToken } from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  // restore the session on app start
  useEffect(() => {
    (async () => {
      try {
        const token = await SecureStore.getItemAsync("token");
        const saved = await SecureStore.getItemAsync("user");
        if (token && saved) {
          setAuthToken(token);
          setUser(JSON.parse(saved));
        }
      } finally {
        setReady(true);
      }
    })();
  }, []);

  const saveSession = async ({ token, user }) => {
    setAuthToken(token);
    setUser(user);
    await SecureStore.setItemAsync("token", token);
    await SecureStore.setItemAsync("user", JSON.stringify(user));
  };

  const login = async (email, password) => saveSession(await loginRequest(email, password));
  const register = async (name, email, password) =>
    saveSession(await registerRequest(name, email, password));

  const logout = async () => {
    setAuthToken(null);
    setUser(null);
    await SecureStore.deleteItemAsync("token");
    await SecureStore.deleteItemAsync("user");
  };

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);