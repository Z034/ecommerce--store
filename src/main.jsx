import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { setUnauthorizedHandler } from "./api/client";
import { sessionExpired } from "./store/authSlice";
import "./index.css";
import App from "./App.jsx";

setUnauthorizedHandler(() => store.dispatch(sessionExpired()));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);