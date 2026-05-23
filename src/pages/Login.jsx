import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff, Zap, Mail, Lock, AlertCircle } from "lucide-react";

const Login = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { login } = useAuth();
  const from      = location.state?.from?.pathname || "/";

  const [form, setForm]       = useState({ email: "", password: "" });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const handleChange = (e) => {
    setError("");
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await login({ email: form.email, password: form.password });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.detail || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#09090e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px 16px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Geist Variable', 'Inter', system-ui, sans-serif",
      }}
    >
      {/* Background glows */}
      <div style={{ position: "absolute", top: "-200px", left: "-200px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-200px", right: "-200px", width: "600px", height: "600px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ width: "100%", maxWidth: "420px" }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 24px rgba(99,102,241,0.4)" }}>
              <Zap size={20} color="#fff" />
            </div>
            <span style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #fff 30%, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              TypingAI
            </span>
          </div>
          <p style={{ color: "#475569", fontSize: "14px" }}>Performance Intelligence Platform</p>
        </div>

        {/* Card */}
        <div
          style={{
            background: "linear-gradient(145deg, #0f0f14, #18181f)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "24px",
            padding: "40px 36px",
            boxShadow: "0 0 60px rgba(99,102,241,0.08), 0 24px 64px rgba(0,0,0,0.5)",
          }}
        >
          <h2 style={{ color: "#f1f5f9", fontSize: "22px", fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.3px" }}>
            Welcome back
          </h2>
          <p style={{ color: "#475569", fontSize: "14px", margin: "0 0 32px" }}>
            Sign in to your account to continue
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)",
                borderRadius: "12px", padding: "12px 16px", marginBottom: "20px",
              }}
            >
              <AlertCircle size={15} color="#f43f5e" />
              <p style={{ color: "#fda4af", fontSize: "13px", margin: 0 }}>{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Email */}
            <div>
              <label style={{ color: "#94a3b8", fontSize: "13px", fontWeight: 500, display: "block", marginBottom: "8px" }}>Email address</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} color="#475569" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="you@example.com" autoComplete="email"
                  style={{
                    width: "100%", padding: "12px 14px 12px 40px",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px", color: "#f1f5f9", fontSize: "14px",
                    outline: "none", transition: "border 0.2s", boxSizing: "border-box",
                  }}
                  onFocus={e => e.target.style.border = "1px solid rgba(99,102,241,0.5)"}
                  onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.08)"}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ color: "#94a3b8", fontSize: "13px", fontWeight: 500, display: "block", marginBottom: "8px" }}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} color="#475569" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type={showPwd ? "text" : "password"} name="password" value={form.password}
                  onChange={handleChange} placeholder="••••••••" autoComplete="current-password"
                  style={{
                    width: "100%", padding: "12px 44px 12px 40px",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px", color: "#f1f5f9", fontSize: "14px",
                    outline: "none", transition: "border 0.2s", boxSizing: "border-box",
                  }}
                  onFocus={e => e.target.style.border = "1px solid rgba(99,102,241,0.5)"}
                  onBlur={e => e.target.style.border = "1px solid rgba(255,255,255,0.08)"}
                />
                <button type="button" onClick={() => setShowPwd(s => !s)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#475569", padding: "4px", display: "flex", alignItems: "center" }}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit" disabled={loading}
              style={{
                marginTop: "8px", padding: "13px",
                background: loading ? "rgba(99,102,241,0.5)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none", borderRadius: "12px", color: "#fff",
                fontSize: "15px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.2s", boxShadow: loading ? "none" : "0 0 24px rgba(99,102,241,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              }}
            >
              {loading ? (
                <>
                  <div style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                  Signing in...
                </>
              ) : "Sign In"}
            </button>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } } input::placeholder { color: #334155; }`}</style>
          </form>
        </div>

        {/* Register link */}
        <p style={{ textAlign: "center", color: "#475569", fontSize: "14px", marginTop: "24px" }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#818cf8", fontWeight: 600, textDecoration: "none" }}>
            Create one free →
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
