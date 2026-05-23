import { Brain, AlertCircle, Target, TrendingUp, Zap, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const cardStyles = {
  bottleneck: {
    bg: "linear-gradient(135deg, rgba(245,158,11,0.1) 0%, rgba(239,68,68,0.05) 100%)",
    border: "rgba(245,158,11,0.25)",
    iconColor: "#fbbf24",
    titleColor: "#fcd34d",
    Icon: AlertCircle,
  },
  practice: {
    bg: "linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.05) 100%)",
    border: "rgba(99,102,241,0.25)",
    iconColor: "#818cf8",
    titleColor: "#a5b4fc",
    Icon: Target,
  },
  trend: {
    bg: "linear-gradient(135deg, rgba(16,185,129,0.1) 0%, rgba(5,150,105,0.05) 100%)",
    border: "rgba(16,185,129,0.25)",
    iconColor: "#34d399",
    titleColor: "#6ee7b7",
    Icon: TrendingUp,
  },
};

const CoachCard = ({ type, title, body, index }) => {
  const s = cardStyles[type];
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      style={{
        background: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: "14px",
        padding: "16px",
      }}
    >
      <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "9px",
            background: `${s.iconColor}18`,
            border: `1px solid ${s.iconColor}30`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "1px",
          }}
        >
          <s.Icon size={15} color={s.iconColor} />
        </div>
        <div>
          <h4 style={{ color: s.titleColor, fontSize: "13px", fontWeight: 600, margin: "0 0 5px", letterSpacing: "0.01em" }}>
            {title}
          </h4>
          <p style={{ color: "#94a3b8", fontSize: "13px", lineHeight: 1.6, margin: 0 }}>
            {body}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const AICoachPanel = ({ recommendations = [], analysis = {} }) => {
  const getMainBottleneck = () => {
    if (!analysis.current_consistency || analysis.current_consistency < 80)
      return "Your consistency drops during longer sessions. Practice with extended tests.";
    if (!analysis.current_accuracy || analysis.current_accuracy < 95)
      return "Accuracy is impacting your effective WPM. Focus on precision over speed.";
    if (analysis.speed_loss > 15)
      return "You're losing significant speed due to corrections. Reduce unnecessary backtracking.";
    if (analysis.fatigue_risk === "high")
      return "Performance drops detected with fatigue. Take regular breaks during practice.";
    return "Your typing is well-balanced. Focus on consistency in longer sessions.";
  };

  const getSuggestedPractice = () => {
    if (!analysis.current_consistency || analysis.current_consistency < 80)
      return "Focus on 30-second endurance tests to build consistency.";
    if (!analysis.current_accuracy || analysis.current_accuracy < 95)
      return "Practice accuracy drills at 50 WPM for precision building.";
    if (analysis.speed_loss > 15)
      return "Reduce correction habits with speed-focused drills at 100–120 WPM.";
    return "Try burst typing sessions at 130–150 WPM to push your limits.";
  };

  const getTrendDescription = () => {
    if (analysis.trend === "improving")
      return "Your typing speed is improving steadily. Keep up the practice!";
    if (analysis.trend === "declining")
      return "Your speed has declined recently. Take a break and refresh your technique.";
    return "Your typing performance is stable. Time to push for improvement.";
  };

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0f0f14 0%, #18181f 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "20px",
        padding: "24px",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        boxShadow: "0 0 40px rgba(99,102,241,0.05), 0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "13px",
            background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))",
            border: "1px solid rgba(99,102,241,0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 0 20px rgba(99,102,241,0.2)",
          }}
        >
          <Brain size={20} color="#818cf8" />
        </div>
        <div>
          <h3 style={{ color: "#f1f5f9", fontSize: "17px", fontWeight: 700, margin: 0, letterSpacing: "-0.3px" }}>
            AI Coach
          </h3>
          <p style={{ color: "#475569", fontSize: "12px", margin: 0 }}>
            Personalized recommendations
          </p>
        </div>
        <div style={{ marginLeft: "auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "4px 10px",
              borderRadius: "20px",
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.2)",
            }}
          >
            <Zap size={11} color="#34d399" />
            <span style={{ color: "#34d399", fontSize: "11px", fontWeight: 600 }}>Live</span>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", flex: 1 }}>
        <CoachCard type="bottleneck" title="Main Bottleneck" body={getMainBottleneck()} index={0} />
        <CoachCard type="practice"   title="Suggested Practice" body={getSuggestedPractice()} index={1} />
        <CoachCard type="trend"      title="Progress Trend" body={getTrendDescription()} index={2} />

        {/* Backend recommendations */}
        {recommendations && recommendations.length > 0 && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "12px", marginTop: "4px" }}>
            <p style={{ color: "#334155", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>
              Additional Tips
            </p>
            {recommendations.map((rec, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  gap: "10px",
                  alignItems: "flex-start",
                  padding: "10px 0",
                  borderBottom: idx < recommendations.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                }}
              >
                <CheckCircle size={14} color="#6366f1" style={{ flexShrink: 0, marginTop: "2px" }} />
                <p style={{ color: "#64748b", fontSize: "12px", lineHeight: 1.6, margin: 0 }}>
                  {typeof rec === "string" ? rec : rec.message || rec}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AICoachPanel;