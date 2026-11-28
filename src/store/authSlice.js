import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginRequest, registerRequest } from "../api/authApi";
import {
  getErrorMessage,
  setToken,
  clearToken,
  getToken,
} from "../api/client";
import { showNotice } from "./uiSlice";


const USER_KEY = "starry-user";

const loadUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return getToken() && raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveSession = (data) => {
  setToken(data.token);
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  } catch {
    // storage blocked: the user will have to log in again after a refresh
  }
};

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await loginRequest(credentials);
      saveSession(data);
      return data.user;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (form, { rejectWithValue }) => {
    try {
      await registerRequest(form);
      const data = await loginRequest({
        email: form.email,
        password: form.password,
      });
      saveSession(data);
      return data.user;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const clearSession = () => {
  clearToken();
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    // ignore
  }
};

export const logout = () => (dispatch) => {
  clearSession();
  dispatch(loggedOut());
};

export const sessionExpired = () => (dispatch) => {
  clearSession();
  dispatch(loggedOut());
  dispatch(
    showNotice({
      message: "Your session has expired. Please sign in again.",
      type: "error",
      action: "signin",
    })
  );
};

const authSlice = createSlice({
  name: "auth",
  initialState: { user: loadUser(), status: "idle", error: null },
  reducers: {
    loggedOut(state) {
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
    clearAuthError(state) {
      state.error = null;
      if (state.status === "failed") state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.status = "loading";
      state.error = null;
    };
    const fulfilled = (state, action) => {
      state.status = "succeeded";
      state.user = action.payload;
    };
    const rejected = (state, action) => {
      state.status = "failed";
      state.error = action.payload || "Something went wrong";
    };

    builder
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, fulfilled)
      .addCase(login.rejected, rejected)
      .addCase(register.pending, pending)
      .addCase(register.fulfilled, fulfilled)
      .addCase(register.rejected, rejected);
  },
});

export const { loggedOut, clearAuthError } = authSlice.actions;

export const selectUser = (state) => state.auth.user;
export const selectAuthStatus = (state) => state.auth.status;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;