import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bell, Search, LayoutDashboard, LineChart, Brain, Upload, Settings, X, CheckCircle2 } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const pageTitles = {
  "/":          { title: "Dashboard",   subtitle: "AI-powered typing analytics" },
  "/analytics": { title: "Analytics",   subtitle: "Deep performance breakdown" },
  "/ai-coach":  { title: "AI Coach",    subtitle: "Personalized training recommendations" },
  "/upload":    { title: "Upload CSV",  subtitle: "Import your typing session data" },
  "/settings":  { title: "Settings",    subtitle: "Customize your experience" },
};

const searchOptions = [
  { name: "Dashboard",  path: "/",          icon: LayoutDashboard },
  { name: "Analytics",  path: "/analytics", icon: LineChart },
  { name: "AI Coach",   path: "/ai-coach",  icon: Brain },
  { name: "Upload CSV", path: "/upload",    icon: Upload },
  { name: "Settings",   path: "/settings",  icon: Settings },
];

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const page = pageTitles[location.pathname] || pageTitles["/"];

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const searchInputRef = useRef(null);

  const initials = user?.name
    ? user.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
    : "T";

  // Handle ⌘K shortcut
  useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setNotificationsOpen(false);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  // Focus input when search opens
  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    } else {
      setSearchQuery("");
    }
  }, [searchOpen]);

  const filteredOptions = searchOptions.filter(opt =>
    opt.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div style={{
        height: "64px", borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(9,9,14,0.9)",
        backdropFilter: "blur(16px)", display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 20px", position: "sticky", top: 0, zIndex: 30,
      }}>
        <div className="navbar-title" style={{ paddingLeft: "48px" }}>
          <style>{`@media (min-width: 1024px) { .navbar-title { padding-left: 0 !important; } }`}</style>
          <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#f1f5f9", margin: 0, letterSpacing: "-0.3px" }}>
            {page.title}
          </h2>
          <p className="navbar-subtitle" style={{ color: "#475569", fontSize: "12px", margin: 0 }}>
            <style>{`@media (max-width: 480px) { .navbar-subtitle { display: none !important; } }`}</style>
            {page.subtitle}
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {/* Search Button */}
          <button className="navbar-search" onClick={() => setSearchOpen(true)} style={{
            display: "flex", alignItems: "center", gap: "8px", padding: "7px 14px", borderRadius: "10px",
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
            color: "#64748b", cursor: "pointer", fontSize: "13px",
          }}>
            <style>{`
              @media (max-width: 640px) { .navbar-search { display: none !important; } }
              .navbar-search:hover { background: rgba(255,255,255,0.07) !important; color: #94a3b8 !important; }
            `}</style>
            <Search size={14} />
            <span>Search...</span>
            <span style={{ fontSize: "11px", padding: "1px 6px", borderRadius: "5px", background: "rgba(255,255,255,0.06)", color: "#475569" }}>⌘K</span>
          </button>

          {/* Notifications Button */}
          <div style={{ position: "relative" }}>
            <button onClick={() => setNotificationsOpen(!notificationsOpen)} style={{
              width: "36px", height: "36px", borderRadius: "10px", background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "#64748b", position: "relative"
            }}>
              <Bell size={15} />
              <div style={{ position: "absolute", top: "8px", right: "8px", width: "6px", height: "6px", borderRadius: "50%", background: "#6366f1", border: "1.5px solid #09090e" }} />
            </button>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {notificationsOpen && (
                <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} transition={{ duration: 0.15 }}
                  style={{
                    position: "absolute", top: "48px", right: 0, width: "320px", background: "#0f0f14",
                    border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "16px",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)", zIndex: 50,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <h3 style={{ fontSize: "14px", fontWeight: 600, color: "#f1f5f9", margin: 0 }}>Notifications</h3>
                    <span style={{ fontSize: "11px", color: "#6366f1", fontWeight: 600, background: "rgba(99,102,241,0.1)", padding: "2px 8px", borderRadius: "12px" }}>1 New</span>
                  </div>
                  
                  <div style={{ display: "flex", gap: "12px", background: "rgba(255,255,255,0.03)", padding: "12px", borderRadius: "12px", cursor: "pointer" }}
                    onClick={() => { navigate("/analytics"); setNotificationsOpen(false); }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(99,102,241,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <CheckCircle2 size={16} color="#818cf8" />
                    </div>
                    <div>
                      <p style={{ color: "#f1f5f9", fontSize: "13px", fontWeight: 500, margin: "0 0 4px" }}>System Ready</p>
                      <p style={{ color: "#94a3b8", fontSize: "12px", margin: 0, lineHeight: 1.4 }}>Your account is set up. Upload a CSV to get started.</p>
                      <p style={{ color: "#475569", fontSize: "11px", marginTop: "6px", margin: "6px 0 0" }}>Just now</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Avatar */}
          <div onClick={() => navigate("/settings")} style={{
            width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, color: "#fff",
            cursor: "pointer", boxShadow: "0 0 14px rgba(99,102,241,0.3)", flexShrink: 0
          }}>
            {initials}
          </div>
        </div>
      </div>

      {/* Command Palette Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "10vh", paddingLeft: "16px", paddingRight: "16px" }}>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}
              style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setSearchOpen(false)}
            />
            
            <motion.div initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ duration: 0.15 }}
              style={{
                position: "relative", width: "100%", maxWidth: "540px", background: "#0f0f14",
                border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", boxShadow: "0 24px 64px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05)",
                overflow: "hidden"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", padding: "16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <Search size={18} color="#64748b" />
                <input ref={searchInputRef} value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  style={{ width: "100%", background: "transparent", border: "none", outline: "none", color: "#f1f5f9", fontSize: "15px", padding: "0 12px" }}
                />
                <button onClick={() => setSearchOpen(false)} style={{ background: "rgba(255,255,255,0.05)", border: "none", borderRadius: "6px", padding: "4px", cursor: "pointer", color: "#94a3b8", display: "flex" }}>
                  <X size={14} />
                </button>
              </div>

              <div style={{ padding: "12px", maxHeight: "300px", overflowY: "auto" }}>
                <p style={{ color: "#475569", fontSize: "11px", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", padding: "8px 12px", margin: 0 }}>Navigation</p>
                {filteredOptions.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                    {filteredOptions.map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button key={opt.path} onClick={() => { navigate(opt.path); setSearchOpen(false); }}
                          style={{
                            display: "flex", alignItems: "center", gap: "12px", width: "100%", padding: "12px 16px",
                            background: "transparent", border: "none", borderRadius: "10px", color: "#f1f5f9",
                            cursor: "pointer", textAlign: "left", transition: "background 0.2s"
                          }}
                          onMouseEnter={e => { e.currentTarget.style.background = "rgba(99,102,241,0.1)"; e.currentTarget.style.color = "#a5b4fc"; }}
                          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#f1f5f9"; }}
                        >
                          <Icon size={16} />
                          <span style={{ fontSize: "14px", fontWeight: 500 }}>{opt.name}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p style={{ textAlign: "center", color: "#64748b", padding: "32px 0", fontSize: "14px", margin: 0 }}>No results found.</p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;