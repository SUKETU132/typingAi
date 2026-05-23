import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = ({ children, predictedWPM }) => {
  return (
    <div style={{
      background: "#09090e", color: "#f1f5f9", minHeight: "100vh",
      fontFamily: "'Geist Variable', 'Inter', system-ui, sans-serif",
    }}>
      <Sidebar predictedWPM={predictedWPM} />

      {/* Main content shifts right on desktop only */}
      <div className="main-content" style={{ marginLeft: 0 }}>
        <style>{`
          @media (min-width: 1024px) { .main-content { margin-left: 272px !important; } }
        `}</style>

        <Navbar />

        <div className="page-content" style={{ padding: "24px 16px" }}>
          <style>{`
            @media (min-width: 768px)  { .page-content { padding: 28px 28px !important; } }
            @media (min-width: 1024px) { .page-content { padding: 32px 36px !important; } }
          `}</style>
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;