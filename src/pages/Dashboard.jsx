import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import DashboardLayout from "../components/layout/DashboardLayout";
import MetricCard from "../components/cards/MetricCard";
import WpmChart from "../components/charts/WpmChart";
import AICoachPanel from "../components/coach/AICoachPanel";
import { getLatestResult } from "../services/api";
import { Gauge, Zap, Target, Activity } from "lucide-react";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getLatestResult();
        if (response.success && response.data) {
          setData(response.data);
          if (response.data.analysis?.predicted_future_wpm) {
            sessionStorage.setItem(
              "predictedPeakWPM",
              response.data.analysis.predicted_future_wpm
            );
          }
        } else {
          setError("No data available. Please upload a CSV file first.");
        }
      } catch (err) {
        setError("Failed to load dashboard data");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                border: "3px solid rgba(99,102,241,0.2)",
                borderTop: "3px solid #6366f1",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                margin: "0 auto 16px",
              }}
            />
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            <p style={{ color: "#475569", fontSize: "14px" }}>Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !data) {
    return (
      <DashboardLayout>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
          <div
            style={{
              textAlign: "center",
              padding: "48px",
              background: "rgba(15,15,20,0.8)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "24px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "rgba(244,63,94,0.1)",
                border: "1px solid rgba(244,63,94,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
              }}
            >
              <Activity size={24} color="#f43f5e" />
            </div>
            <p style={{ color: "#f43f5e", fontSize: "15px", fontWeight: 600, marginBottom: "8px" }}>
              {error || "No data available"}
            </p>
            <p style={{ color: "#475569", fontSize: "13px" }}>
              Upload a CSV file to see your typing analytics
            </p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const features = data.features || {};
  const analysis = data.analysis || {};
  const recommendations = data.recommendations || [];
  const wpmHistory = data.wpm_history || [];

  const metrics = [
    {
      title: "Current WPM",
      value: Math.round(analysis.current_wpm || 0),
      subtitle:
        analysis.trend === "improving" ? "↑ Speed improving" :
        analysis.trend === "declining" ? "↓ Speed declining" :
        "→ Stable speed",
      accentKey: "wpm",
      icon: Gauge,
    },
    {
      title: "Raw WPM",
      value: Math.round((analysis.current_wpm || 0) + (analysis.speed_loss || 0)),
      subtitle: "Burst speed potential",
      accentKey: "rawwpm",
      icon: Zap,
    },
    {
      title: "Consistency",
      value: `${Math.round(analysis.current_consistency || 0)}%`,
      subtitle:
        analysis.current_consistency >= 85 ? "Excellent consistency" :
        analysis.current_consistency >= 80 ? "Good consistency" :
        "Needs improvement",
      accentKey: "consistency",
      icon: Target,
    },
    {
      title: "Speed Loss",
      value: Math.round(analysis.speed_loss || 0),
      subtitle:
        analysis.speed_loss < 10 ? "Minimal corrections" :
        analysis.speed_loss < 20 ? "Moderate corrections" :
        "Excessive corrections",
      accentKey: "speedloss",
      icon: Activity,
    },
  ];

  return (
    <DashboardLayout predictedWPM={Math.round(analysis.predicted_future_wpm || 0)}>
      <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

        {/* Metric Cards */}
        <div className="metrics-grid">
          <style>{`
            .metrics-grid { display: grid; grid-template-columns: 1fr; gap: 16px; }
            @media (min-width: 640px) { .metrics-grid { grid-template-columns: repeat(2, 1fr); } }
            @media (min-width: 1280px) { .metrics-grid { grid-template-columns: repeat(4, 1fr); } }
          `}</style>
          {metrics.map((m, i) => (
            <MetricCard key={m.title} {...m} index={i} />
          ))}
        </div>

        {/* Chart + Coach */}
        <div className="dashboard-content-grid">
          <style>{`
            .dashboard-content-grid { display: grid; grid-template-columns: 1fr; gap: 16px; align-items: start; }
            @media (min-width: 1024px) { .dashboard-content-grid { grid-template-columns: 1fr 380px; } }
          `}</style>
          <WpmChart data={wpmHistory} />
          <AICoachPanel recommendations={recommendations} analysis={analysis} />
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;