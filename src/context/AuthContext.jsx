import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { loginUser, registerUser, getCurrentUser } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(() => localStorage.getItem("typingai_token"));
  const [loading, setLoading] = useState(true); // true while validating token on mount

  // Validate stored token on first load
  useEffect(() => {
    const validate = async () => {
      const stored = localStorage.getItem("typingai_token");
      if (!stored) {
        setLoading(false);
        return;
      }
      try {
        const data = await getCurrentUser();
        setUser(data.user);
        setToken(stored);
      } catch {
        // Token invalid/expired — clear everything
        localStorage.removeItem("typingai_token");
        localStorage.removeItem("typingai_user");
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    validate();
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const data = await loginUser({ email, password });
    localStorage.setItem("typingai_token", data.access_token);
    localStorage.setItem("typingai_user", JSON.stringify(data.user));
    setToken(data.access_token);
    setUser(data.user);
    return data;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const data = await registerUser({ name, email, password });
    localStorage.setItem("typingai_token", data.access_token);
    localStorage.setItem("typingai_user", JSON.stringify(data.user));
    setToken(data.access_token);
    setUser(data.user);
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("typingai_token");
    localStorage.removeItem("typingai_user");
    sessionStorage.removeItem("predictedPeakWPM");
    setToken(null);
    setUser(null);
    window.location.href = "/login";
  }, []);

  const value = { user, token, loading, login, register, logout, isAuthenticated: !!token };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
