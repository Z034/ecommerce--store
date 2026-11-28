import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X } from "lucide-react";
import {
  login,
  register,
  clearAuthError,
  selectAuthStatus,
  selectAuthError,
} from "../store/authSlice";

function AuthModal({ open, onClose }) {
  const dispatch = useDispatch();
  const status = useSelector(selectAuthStatus);
  const apiError = useSelector(selectAuthError);

  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      dispatch(clearAuthError());
      setLocalError("");
    }
  }, [open, dispatch]);

  if (!open) return null;

  const loading = status === "loading";

  const switchMode = (next) => {
    setMode(next);
    setLocalError("");
    dispatch(clearAuthError());
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (
      !form.email.trim() ||
      !form.password ||
      (mode === "register" && !form.name.trim())
    ) {
      setLocalError("Please fill in all fields");
      return;
    }
    if (mode === "register" && form.password.length < 6) {
      setLocalError("Password must be at least 6 characters");
      return;
    }

    const action =
      mode === "login"
        ? login({ email: form.email, password: form.password })
        : register(form);

    try {
      await dispatch(action).unwrap();
      setForm({ name: "", email: "", password: "" });
      onClose();
    } catch {
      // the message is already in the Redux state
    }
  };

  const error = localError || apiError;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <h2>{mode === "login" ? "Welcome back" : "Create an account"}</h2>
          <button className="icon-btn" aria-label="Close" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        <div className="auth-tabs">
          <button
            type="button"
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => switchMode("login")}
          >
            Sign in
          </button>
          <button
            type="button"
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => switchMode("register")}
          >
            Register
          </button>
        </div>

        <form className="auth-form" onSubmit={onSubmit} noValidate>
          {mode === "register" && (
            <>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={onChange}
                autoComplete="name"
              />
            </>
          )}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            autoComplete="email"
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            autoComplete={mode === "login" ? "current-password" : "new-password"}
          />

          {error && <p className="auth-error">{error}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
              ? "Sign in"
              : "Create account"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AuthModal;