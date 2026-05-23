import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/layout/DashboardLayout";
import { User, Mail, Calendar, Shield, Bell, Palette, Database, LogOut } from "lucide-react";

const SettingRow = ({ icon: Icon, label, value, action }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "16px 20px", borderRadius: "14px",
    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)",
    marginBottom: "10px",
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
      <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon size={16} color="#818cf8" />
      </div>
      <div>
        <p style={{ color: "#94a3b8", fontSize: "12px", margin: "0 0 2px" }}>{label}</p>
        <p style={{ color: "#f1f5f9", fontSize: "14px", fontWeight: 500, margin: 0 }}>{value}</p>
      </div>
    </div>
    {action}
  </div>
);

const Settings = () => {
  const { user, logout } = useAuth();

  const joined = user?.created_at
    ? new Date(user.created_at).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    : "—";

  return (
    <DashboardLayout>
      <div style={{ maxWidth: "680px" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ color: "#f1f5f9", fontSize: "30px", fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.5px" }}>Settings</h1>
          <p style={{ color: "#475569", fontSize: "14px", margin: 0 }}>Manage your account and preferences</p>
        </div>

        {/* Profile */}
        <section style={{ marginBottom: "32px" }}>
          <p style={{ color: "#334155", fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>Account</p>
          <SettingRow icon={User}     label="Display Name"  value={user?.name || "—"} />
          <SettingRow icon={Mail}     label="Email Address" value={user?.email || "—"} />
          <SettingRow icon={Calendar} label="Member Since"  value={joined} />
          <SettingRow icon={Shield}   label="Account Type"  value="Free Plan" />
        </section>

        {/* Preferences */}
        <section style={{ marginBottom: "32px" }}>
          <p style={{ color: "#334155", fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>Preferences</p>
          <SettingRow icon={Palette} label="Theme" value="Dark Mode" action={
            <div style={{ padding: "4px 12px", borderRadius: "8px", background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.3)", color: "#818cf8", fontSize: "12px", fontWeight: 600 }}>Active</div>
          } />
          <SettingRow icon={Bell} label="Notifications" value="Session upload alerts" action={
            <div style={{ width: "36px", height: "20px", borderRadius: "10px", background: "linear-gradient(135deg, #6366f1, #8b5cf6)", position: "relative", cursor: "pointer" }}>
              <div style={{ position: "absolute", right: "3px", top: "3px", width: "14px", height: "14px", borderRadius: "50%", background: "#fff" }} />
            </div>
          } />
          <SettingRow icon={Database} label="Data Storage" value="Local SQLite database" />
        </section>

        {/* Danger zone */}
        <section>
          <p style={{ color: "#334155", fontSize: "11px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "12px" }}>Session</p>
          <button onClick={logout} style={{
            display: "flex", alignItems: "center", gap: "12px", width: "100%",
            padding: "16px 20px", borderRadius: "14px", border: "1px solid rgba(244,63,94,0.25)",
            background: "rgba(244,63,94,0.05)", cursor: "pointer", textAlign: "left",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(244,63,94,0.1)"; e.currentTarget.style.borderColor = "rgba(244,63,94,0.4)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(244,63,94,0.05)"; e.currentTarget.style.borderColor = "rgba(244,63,94,0.25)"; }}
          >
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "rgba(244,63,94,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <LogOut size={16} color="#f43f5e" />
            </div>
            <div>
              <p style={{ color: "#f43f5e", fontSize: "14px", fontWeight: 600, margin: "0 0 2px" }}>Sign Out</p>
              <p style={{ color: "#475569", fontSize: "12px", margin: 0 }}>You will be redirected to the login page</p>
            </div>
          </button>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
