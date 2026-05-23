import { createBrowserRouter } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard  from "./pages/Dashboard";
import Upload     from "./pages/Upload";
import Analytics  from "./pages/Analytics";
import AICoach    from "./pages/AICoach";
import Settings   from "./pages/Settings";
import Login      from "./pages/Login";
import Register   from "./pages/Register";
import NotFound   from "./pages/NotFound";

export const router = createBrowserRouter([
  // ── Public ────────────────────────────────────────────────────────────────
  { path: "/login",    element: <Login /> },
  { path: "/register", element: <Register /> },

  // ── Protected ─────────────────────────────────────────────────────────────
  { path: "/",          element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
  { path: "/upload",    element: <ProtectedRoute><Upload /></ProtectedRoute> },
  { path: "/analytics", element: <ProtectedRoute><Analytics /></ProtectedRoute> },
  { path: "/ai-coach",  element: <ProtectedRoute><AICoach /></ProtectedRoute> },
  { path: "/settings",  element: <ProtectedRoute><Settings /></ProtectedRoute> },

  // ── Catch-all 404 ─────────────────────────────────────────────────────────
  { path: "*", element: <NotFound /> },
]);