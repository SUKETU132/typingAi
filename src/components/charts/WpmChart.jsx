import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import { useEffect, useState } from "react";
import { getWpmTrend } from "../../services/api";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          background: "rgba(15,15,22,0.95)",
          border: "1px solid rgba(99,102,241,0.3)",
          borderRadius: "12px",
          padding: "12px 16px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        <p style={{ color: "#94a3b8", fontSize: "12px", marginBottom: "4px" }}>{label}</p>
        <p style={{ color: "#fff", fontSize: "20px", fontWeight: 700, letterSpacing: "-1px", margin: 0 }}>
          {payload[0].value}
          <span style={{ fontSize: "12px", fontWeight: 400, color: "#6366f1", marginLeft: "4px" }}>WPM</span>
        </p>
      </div>
    );
  }
  return null;
};

const WpmChart = ({ data = [] }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(!data || data.length === 0);

  useEffect(() => {
    if (data && data.length > 0) {
      setChartData(data);
      setLoading(false);
    } else {
      const fetchTrend = async () => {
        try {
          const response = await getWpmTrend(7);
          if (response.success) setChartData(response.data);
        } catch {
          setChartData([
            { day: "Mon", wpm: 0 }, { day: "Tue", wpm: 0 },
            { day: "Wed", wpm: 0 }, { day: "Thu", wpm: 0 },
            { day: "Fri", wpm: 0 }, { day: "Sat", wpm: 0 }, { day: "Sun", wpm: 0 },
          ]);
        } finally {
          setLoading(false);
        }
      };
      fetchTrend();
    }
  }, [data]);

  const displayData = chartData.map((item, i) => ({
    day: item.day || `T${i + 1}`,
    wpm: item.wpm || 0,
  }));

  const maxWpm = Math.max(...displayData.map(d => d.wpm), 0);
  const minWpm = Math.min(...displayData.map(d => d.wpm), 0);
  const avgWpm = displayData.length
    ? Math.round(displayData.reduce((s, d) => s + d.wpm, 0) / displayData.length)
    : 0;
  const lastWpm = displayData[displayData.length - 1]?.wpm || 0;
  const prevWpm = displayData[displayData.length - 2]?.wpm || 0;
  const trendUp = lastWpm > prevWpm;
  const trendFlat = lastWpm === prevWpm;

  const TrendIcon = trendFlat ? Minus : trendUp ? TrendingUp : TrendingDown;
  const trendColor = trendFlat ? "#94a3b8" : trendUp ? "#10b981" : "#f43f5e";

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0f0f14 0%, #18181f 100%)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "20px",
        padding: "28px",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 0 40px rgba(99,102,241,0.07), 0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Background grid glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "70%",
          height: "70%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.04) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h3 style={{ color: "#f1f5f9", fontSize: "17px", fontWeight: 700, margin: 0, letterSpacing: "-0.3px" }}>
            WPM Trend
          </h3>
          <p style={{ color: "#475569", fontSize: "13px", margin: "4px 0 0" }}>
            Session-by-session progression
          </p>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "#475569", fontSize: "11px", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Avg</p>
            <p style={{ color: "#94a3b8", fontSize: "16px", fontWeight: 700, margin: 0 }}>{avgWpm}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "#475569", fontSize: "11px", margin: 0, textTransform: "uppercase", letterSpacing: "0.06em" }}>Peak</p>
            <p style={{ color: "#c4b5fd", fontSize: "16px", fontWeight: 700, margin: 0 }}>{maxWpm}</p>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "6px 12px",
              borderRadius: "8px",
              background: trendUp ? "rgba(16,185,129,0.1)" : trendFlat ? "rgba(148,163,184,0.1)" : "rgba(244,63,94,0.1)",
              border: `1px solid ${trendColor}33`,
            }}
          >
            <TrendIcon size={14} color={trendColor} />
            <span style={{ color: trendColor, fontSize: "13px", fontWeight: 600 }}>
              {trendFlat ? "Stable" : trendUp ? "Rising" : "Falling"}
            </span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div style={{ height: "260px" }}>
        {loading ? (
          <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  border: "3px solid rgba(99,102,241,0.2)",
                  borderTop: "3px solid #6366f1",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              <p style={{ color: "#475569", fontSize: "13px" }}>Loading chart...</p>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={displayData} margin={{ top: 5, right: 5, left: -15, bottom: 5 }}>
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                stroke="transparent"
                tick={{ fill: "#475569", fontSize: 11, fontWeight: 500 }}
                tickLine={false}
                axisLine={false}
                interval={Math.floor(displayData.length / 8)}
              />
              <YAxis
                stroke="transparent"
                tick={{ fill: "#475569", fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                domain={[Math.max(0, minWpm - 10), maxWpm + 10]}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(99,102,241,0.2)", strokeWidth: 1, strokeDasharray: "4 4" }} />
              {avgWpm > 0 && (
                <ReferenceLine
                  y={avgWpm}
                  stroke="rgba(99,102,241,0.25)"
                  strokeDasharray="6 3"
                  label={{ value: `avg ${avgWpm}`, position: "right", fill: "#6366f1", fontSize: 10 }}
                />
              )}
              <Line
                type="monotone"
                dataKey="wpm"
                stroke="url(#lineGrad)"
                strokeWidth={2.5}
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "#6366f1",
                  stroke: "#1e1e2e",
                  strokeWidth: 2,
                  filter: "url(#glow)",
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default WpmChart;