import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff, Zap, Mail, Lock, User as UserIcon, AlertCircle, CheckCircle } from "lucide-react";

const getPasswordStrength = (pwd) => {
  if (pwd.length === 0) return { score: 0, label: "", color: "transparent" };
  if (pwd.length < 6)   return { score: 1, label: "Too short", color: "#f43f5e" };
  let score = 1;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score <= 2) return { score, label: "Weak", color: "#f59e0b" };
  if (score <= 3) return { score, label: "Fair", color: "#eab308" };
  if (score <= 4) return { score, label: "Good", color: "#10b981" };
  return { score, label: "Strong", color: "#6366f1" };
};

const Register = () => {
  const navigate     = useNavigate();
  const { register } = useAuth();

  const [form, setForm]         = useState({ name: "", email: "", password: "", confirm: "" });
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const strength = getPasswordStrength(form.password);

  const handleChange = (e) => {
    setError("");
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await register({ name: form.name, email: form.email, password: form.password });
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px 12px 40px",
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px", color: "#f1f5f9", fontSize: "14px",
    outline: "none", transition: "border 0.2s", boxSizing: "border-box",
  };
  const iconStyle = { position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" };
  const labelStyle = { color: "#94a3b8", fontSize: "13px", fontWeight: 500, display: "block", marginBottom: "8px" };
  const onFocus = (e) => e.target.style.border = "1px solid rgba(99,102,241,0.5)";
  const onBlur  = (e) => e.target.style.border = "1px solid rgba(255,255,255,0.08)";

  return (
    <div style={{
      minHeight: "100vh", background: "#09090e",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "24px 16px", position: "relative", overflow: "hidden",
      fontFamily: "'Geist Variable', 'Inter', system-ui, sans-serif",
    }}>
      <div style={{ position: "absolute", top: "-200px", right: "-100px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-200px", left: "-100px", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ width: "100%", maxWidth: "440px" }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
            <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 24px rgba(99,102,241,0.4)" }}>
              <Zap size={20} color="#fff" />
            </div>
            <span style={{ fontSize: "26px", fontWeight: 800, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #fff 30%, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              TypingAI
            </span>
          </div>
          <p style={{ color: "#475569", fontSize: "14px" }}>Create your free account</p>
        </div>

        {/* Card */}
        <div style={{
          background: "linear-gradient(145deg, #0f0f14, #18181f)",
          border: "1px solid rgba(255,255,255,0.08)", borderRadius: "24px",
          padding: "40px 36px",
          boxShadow: "0 0 60px rgba(99,102,241,0.08), 0 24px 64px rgba(0,0,0,0.5)",
        }}>
          <h2 style={{ color: "#f1f5f9", fontSize: "22px", fontWeight: 700, margin: "0 0 6px", letterSpacing: "-0.3px" }}>
            Create account
          </h2>
          <p style={{ color: "#475569", fontSize: "14px", margin: "0 0 28px" }}>
            Start tracking your typing performance
          </p>

          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)", borderRadius: "12px", padding: "12px 16px", marginBottom: "20px" }}>
              <AlertCircle size={15} color="#f43f5e" />
              <p style={{ color: "#fda4af", fontSize: "13px", margin: 0 }}>{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {/* Name */}
            <div>
              <label style={labelStyle}>Display name</label>
              <div style={{ position: "relative" }}>
                <UserIcon size={15} color="#475569" style={iconStyle} />
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  placeholder="Your name" autoComplete="name"
                  style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={labelStyle}>Email address</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} color="#475569" style={iconStyle} />
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  placeholder="you@example.com" autoComplete="email"
                  style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={labelStyle}>Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} color="#475569" style={iconStyle} />
                <input type={showPwd ? "text" : "password"} name="password" value={form.password}
                  onChange={handleChange} placeholder="Min. 6 characters" autoComplete="new-password"
                  style={{ ...inputStyle, paddingRight: "44px" }} onFocus={onFocus} onBlur={onBlur} />
                <button type="button" onClick={() => setShowPwd(s => !s)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#475569", padding: "4px", display: "flex", alignItems: "center" }}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {/* Strength bar */}
              {form.password.length > 0 && (
                <div style={{ marginTop: "8px" }}>
                  <div style={{ display: "flex", gap: "4px", marginBottom: "4px" }}>
                    {[1,2,3,4,5].map(i => (
                      <div key={i} style={{ flex: 1, height: "3px", borderRadius: "9999px", background: i <= strength.score ? strength.color : "rgba(255,255,255,0.08)", transition: "background 0.3s" }} />
                    ))}
                  </div>
                  <p style={{ color: strength.color, fontSize: "11px", fontWeight: 500 }}>{strength.label}</p>
                </div>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label style={labelStyle}>Confirm password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} color="#475569" style={iconStyle} />
                <input type="password" name="confirm" value={form.confirm}
                  onChange={handleChange} placeholder="Repeat password" autoComplete="new-password"
                  style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
                {form.confirm && (
                  <div style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)" }}>
                    {form.password === form.confirm
                      ? <CheckCircle size={15} color="#10b981" />
                      : <AlertCircle size={15} color="#f43f5e" />}
                  </div>
                )}
              </div>
            </div>

            {/* Submit */}
            <button type="submit" disabled={loading}
              style={{
                marginTop: "10px", padding: "13px",
                background: loading ? "rgba(99,102,241,0.5)" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none", borderRadius: "12px", color: "#fff",
                fontSize: "15px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.2s", boxShadow: loading ? "none" : "0 0 24px rgba(99,102,241,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              }}>
              {loading ? (
                <>
                  <div style={{ width: "16px", height: "16px", border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid #fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                  Creating account...
                </>
              ) : "Create Account"}
            </button>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } } input::placeholder { color: #334155; }`}</style>
          </form>
        </div>

        <p style={{ textAlign: "center", color: "#475569", fontSize: "14px", marginTop: "24px" }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#818cf8", fontWeight: 600, textDecoration: "none" }}>
            Sign in →
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
