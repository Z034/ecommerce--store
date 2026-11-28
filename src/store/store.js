import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import favoritesReducer from "./favoritesSlice";
import productsReducer from "./productsSlice";
import authReducer from "./authSlice";
import uiReducer from "./uiSlice";

const STORAGE_KEY = "starry-gallery-state-v2";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoritesReducer,
    products: productsReducer,
    auth: authReducer,
    ui: uiReducer,
  },
  preloadedState: loadState(),
});

store.subscribe(() => {
  try {
    const { cart, favorites } = store.getState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, favorites }));
  } catch {
    // storage blocked: the app still works
  }
});