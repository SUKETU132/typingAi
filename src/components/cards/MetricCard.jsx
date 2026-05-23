import { motion } from "framer-motion";

const accentMap = {
  wpm:         { from: "#6366f1", to: "#8b5cf6", glow: "rgba(99,102,241,0.15)" },
  rawwpm:      { from: "#06b6d4", to: "#3b82f6", glow: "rgba(6,182,212,0.15)"  },
  consistency: { from: "#10b981", to: "#059669", glow: "rgba(16,185,129,0.15)" },
  speedloss:   { from: "#f59e0b", to: "#ef4444", glow: "rgba(245,158,11,0.15)" },
  default:     { from: "#6366f1", to: "#8b5cf6", glow: "rgba(99,102,241,0.15)" },
};

const MetricCard = ({ title, value, subtitle, accentKey = "default", icon: Icon, index = 0 }) => {
  const accent = accentMap[accentKey] || accentMap.default;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      style={{ height: "100%" }}
    >
      <div
        style={{
          background: "linear-gradient(145deg, #0f0f14 0%, #18181f 100%)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "20px",
          padding: "28px 24px",
          position: "relative",
          overflow: "hidden",
          height: "100%",
          boxShadow: `0 0 40px ${accent.glow}, 0 8px 32px rgba(0,0,0,0.4)`,
          display: "flex",
          flexDirection: "column",
          gap: "0",
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: `linear-gradient(90deg, ${accent.from}, ${accent.to})`,
            borderRadius: "20px 20px 0 0",
          }}
        />

        {/* Glow orb in background */}
        <div
          style={{
            position: "absolute",
            top: "-30px",
            right: "-30px",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${accent.glow} 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        {/* Header row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <p style={{ color: "#94a3b8", fontSize: "13px", fontWeight: 500, letterSpacing: "0.04em", textTransform: "uppercase" }}>
            {title}
          </p>
          {Icon && (
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: `linear-gradient(135deg, ${accent.from}22, ${accent.to}22)`,
                border: `1px solid ${accent.from}44`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon size={16} style={{ color: accent.from }} />
            </div>
          )}
        </div>

        {/* Value */}
        <div style={{ marginBottom: "12px" }}>
          <span
            style={{
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1,
              background: `linear-gradient(135deg, #ffffff 40%, ${accent.from})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-2px",
            }}
          >
            {value}
          </span>
        </div>

        {/* Subtitle */}
        <p style={{ color: "#64748b", fontSize: "13px", fontWeight: 400, marginTop: "auto" }}>
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
};

export default MetricCard;