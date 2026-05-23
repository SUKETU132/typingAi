import { LayoutDashboard, Brain, LineChart, Upload, Settings, Menu, Zap, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "../../context/AuthContext";
import { getLatestResult } from "../../services/api";

const navItems = [
  { title: "Dashboard",  icon: LayoutDashboard, path: "/" },
  { title: "Analytics",  icon: LineChart,        path: "/analytics" },
  { title: "AI Coach",   icon: Brain,            path: "/ai-coach" },
  { title: "Upload CSV", icon: Upload,           path: "/upload" },
  { title: "Settings",   icon: Settings,         path: "/settings" },
];

const SidebarContent = ({ predictedWPM = 0, onClose }) => {
  const location              = useLocation();
  const { user, logout }      = useAuth();
  const [displayWPM, setDisplayWPM] = useState(predictedWPM);

  useEffect(() => {
    if (predictedWPM > 0) {
      setDisplayWPM(Math.round(predictedWPM));
      sessionStorage.setItem("predictedPeakWPM", predictedWPM.toString());
    } else {
      const stored = sessionStorage.getItem("predictedPeakWPM");
      if (stored && Number(stored) > 0) {
        setDisplayWPM(Math.round(Number(stored)));
      } else {
        getLatestResult().then(res => {
          if (res.success && res.data?.analysis?.predicted_future_wpm) {
            const val = res.data.analysis.predicted_future_wpm;
            setDisplayWPM(Math.round(val));
            sessionStorage.setItem("predictedPeakWPM", val.toString());
          }
        }).catch(err => console.error("Failed to fetch predicted WPM for sidebar:", err));
      }
    }
  }, [predictedWPM]);

  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <div style={{
      height: "100%", background: "linear-gradient(180deg, #09090e 0%, #0d0d14 100%)",
      padding: "28px 20px", display: "flex", flexDirection: "column",
      borderRight: "1px solid rgba(255,255,255,0.06)",
    }}>
      {/* Logo */}
      <div style={{ marginBottom: "40px", padding: "0 8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
          <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 20px rgba(99,102,241,0.4)", flexShrink: 0 }}>
            <Zap size={16} color="#fff" />
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 800, letterSpacing: "-0.5px", background: "linear-gradient(135deg, #ffffff 30%, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", margin: 0 }}>
            TypingAI
          </h1>
        </div>
        <p style={{ color: "#475569", fontSize: "11px", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase", paddingLeft: "44px" }}>
          Performance Intelligence
        </p>
      </div>

      <p style={{ color: "#334155", fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0 12px", marginBottom: "10px" }}>
        Navigation
      </p>

      {/* Nav */}
      <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.title} to={item.path} onClick={onClose}
              style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "11px 14px", borderRadius: "12px", textDecoration: "none",
                transition: "all 0.2s ease",
                background: isActive ? "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))" : "transparent",
                border: isActive ? "1px solid rgba(99,102,241,0.3)" : "1px solid transparent",
                color: isActive ? "#c4b5fd" : "#64748b", position: "relative",
              }}
              onMouseEnter={e => { if (!isActive) { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)"; }}}
              onMouseLeave={e => { if (!isActive) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#64748b"; e.currentTarget.style.border = "1px solid transparent"; }}}
            >
              {isActive && <div style={{ position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)", width: "3px", height: "60%", background: "linear-gradient(180deg, #6366f1, #8b5cf6)", borderRadius: "0 4px 4px 0" }} />}
              <Icon size={17} />
              <span style={{ fontSize: "14px", fontWeight: isActive ? 600 : 500 }}>{item.title}</span>
            </Link>
          );
        })}
      </nav>

      <div style={{ flex: 1 }} />

      {/* Predicted Peak WPM */}
      {displayWPM > 0 && (
        <div style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.06) 100%)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: "16px", padding: "20px", marginBottom: "16px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: "-20px", right: "-20px", width: "100px", height: "100px", borderRadius: "50%", background: "radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
            <Zap size={13} color="#a5b4fc" />
            <p style={{ color: "#94a3b8", fontSize: "11px", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", margin: 0 }}>
              Predicted Peak
            </p>
          </div>
          <div style={{ fontSize: "40px", fontWeight: 800, lineHeight: 1, letterSpacing: "-2px", background: "linear-gradient(135deg, #ffffff 40%, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "6px" }}>
            {displayWPM}
          </div>
          <p style={{ color: "#475569", fontSize: "12px", margin: 0 }}>WPM based on your progression</p>
        </div>
      )}

      {/* User + logout */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, color: "#fff", flexShrink: 0, boxShadow: "0 0 12px rgba(99,102,241,0.3)" }}>
          {initials}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ color: "#f1f5f9", fontSize: "13px", fontWeight: 600, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {user?.name || "User"}
          </p>
          <p style={{ color: "#475569", fontSize: "11px", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {user?.email || ""}
          </p>
        </div>
        <button onClick={logout}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#475569", padding: "6px", borderRadius: "8px", display: "flex", alignItems: "center", transition: "all 0.2s", flexShrink: 0 }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(244,63,94,0.1)"; e.currentTarget.style.color = "#f43f5e"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = "#475569"; }}
          title="Sign out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </div>
  );
};

const Sidebar = ({ predictedWPM }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <style>{`
        @media (min-width: 1024px) {
          .sidebar-desktop { display: block !important; }
          .sidebar-mobile-btn { display: none !important; }
        }
        @media (max-width: 1023px) {
          .sidebar-desktop { display: none !important; }
          .sidebar-mobile-btn { display: flex !important; }
        }
      `}</style>

      {/* Desktop */}
      <div className="sidebar-desktop" style={{ display: "none", position: "fixed", left: 0, top: 0, height: "100vh", width: "272px", zIndex: 40 }}>
        <SidebarContent predictedWPM={predictedWPM} />
      </div>

      {/* Mobile hamburger */}
      <div className="sidebar-mobile-btn" style={{ display: "none", position: "fixed", top: "16px", left: "16px", zIndex: 50 }}>
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button style={{ padding: "10px 12px", borderRadius: "12px", background: "rgba(15,15,20,0.95)", border: "1px solid rgba(255,255,255,0.08)", color: "#fff", cursor: "pointer", backdropFilter: "blur(10px)", display: "flex", alignItems: "center" }}>
              <Menu size={20} />
            </button>
          </SheetTrigger>
          <SheetContent side="left" style={{ width: "280px", padding: 0, background: "#09090e", border: "none" }}>
            <SidebarContent predictedWPM={predictedWPM} onClose={() => setMobileOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default Sidebar;