import axios from "axios";

export const api = axios.create({
  baseURL: "https://backend-typingai.onrender.com/api/v1",
});

// ── Request interceptor: attach JWT token ─────────────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("typingai_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ── Response interceptor: handle 401 globally ─────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("typingai_token");
      localStorage.removeItem("typingai_user");
      // Redirect to login if not already there
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// ── Auth API ──────────────────────────────────────────────────────────────
export const registerUser = async ({ name, email, password }) => {
  const res = await api.post("/auth/register", { name, email, password });
  return res.data;
};

export const loginUser = async ({ email, password }) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};

export const getCurrentUser = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

// ── Data API ──────────────────────────────────────────────────────────────
export const getLatestResult = async () => {
  const response = await api.get("/latest-result");
  return response.data;
};

export const getResultsHistory = async (limit = 10) => {
  const response = await api.get("/results-history", { params: { limit } });
  return response.data;
};

export const getWpmTrend = async (days = 7) => {
  const response = await api.get("/wpm-trend", { params: { days } });
  return response.data;
};