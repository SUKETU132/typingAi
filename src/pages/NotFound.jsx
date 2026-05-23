import { Link } from "react-router-dom";
import { Home, AlertTriangle } from "lucide-react";

const NotFound = () => (
  <div style={{
    minHeight: "100vh", background: "#09090e", display: "flex",
    alignItems: "center", justifyContent: "center",
    fontFamily: "'Geist Variable', 'Inter', system-ui, sans-serif",
  }}>
    <div style={{ textAlign: "center", padding: "48px 24px" }}>
      <div style={{
        width: "72px", height: "72px", borderRadius: "20px",
        background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)",
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 24px",
      }}>
        <AlertTriangle size={32} color="#f43f5e" />
      </div>
      <h1 style={{ color: "#f1f5f9", fontSize: "72px", fontWeight: 800, margin: "0 0 8px", letterSpacing: "-4px", lineHeight: 1 }}>
        404
      </h1>
      <p style={{ color: "#94a3b8", fontSize: "18px", fontWeight: 600, margin: "0 0 8px" }}>
        Page not found
      </p>
      <p style={{ color: "#475569", fontSize: "14px", margin: "0 0 32px" }}>
        This page doesn't exist. It may have been moved or deleted.
      </p>
      <Link to="/" style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        padding: "12px 24px", borderRadius: "12px",
        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
        color: "#fff", textDecoration: "none", fontSize: "14px", fontWeight: 600,
        boxShadow: "0 0 24px rgba(99,102,241,0.3)",
      }}>
        <Home size={16} /> Back to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFound;
