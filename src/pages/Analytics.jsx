import { useState, useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { getResultsHistory } from "../services/api";
import { TrendingUp, Target, AlertCircle, CheckCircle } from "lucide-react";

const Analytics = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await getResultsHistory(30);
        if (response.success && response.data) {
          setResults(response.data);
        } else {
          setError("No analysis results found");
        }
      } catch (err) {
        setError("Failed to load analytics data");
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
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-zinc-700 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-zinc-400">Loading analytics...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || results.length === 0) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-red-400 mb-4">{error || "No data available"}</p>
            <p className="text-zinc-500">Upload CSV files to see detailed analytics</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Prepare data for charts
  const wpmTrend = results.map((r, idx) => ({
    session: `Session ${results.length - idx}`,
    avg: r.features.avg_wpm,
    max: r.features.max_wpm,
    current: r.analysis.current_wpm,
  }));

  const accuracyTrend = results.map((r, idx) => ({
    session: `Session ${results.length - idx}`,
    accuracy: r.features.avg_accuracy,
  }));

  const consistencyData = results.map((r, idx) => ({
    session: `Session ${results.length - idx}`,
    consistency: r.features.avg_consistency,
  }));

  const trendSummary = {
    improving: results.filter(r => r.analysis.trend === "improving").length,
    stable: results.filter(r => r.analysis.trend === "stable").length,
    declining: results.filter(r => r.analysis.trend === "declining").length,
  };

  const COLORS = ["#22c55e", "#64748b", "#ef4444"];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Analytics</h1>
          <p className="text-zinc-500">Detailed analysis of your typing performance over time</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <h3 className="text-lg font-semibold">Total Sessions</h3>
            </div>
            <p className="text-4xl font-bold">{results.length}</p>
            <p className="text-zinc-500 text-sm mt-2">Typing tests analyzed</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-8 h-8 text-blue-400" />
              <h3 className="text-lg font-semibold">Avg WPM</h3>
            </div>
            <p className="text-4xl font-bold">
              {Math.round(results.reduce((acc, r) => acc + r.features.avg_wpm, 0) / results.length)}
            </p>
            <p className="text-zinc-500 text-sm mt-2">Average across all sessions</p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-8 h-8 text-amber-400" />
              <h3 className="text-lg font-semibold">Avg Accuracy</h3>
            </div>
            <p className="text-4xl font-bold">
              {Math.round(results.reduce((acc, r) => acc + r.features.avg_accuracy, 0) / results.length)}%
            </p>
            <p className="text-zinc-500 text-sm mt-2">Typing precision</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* WPM Trend */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-xl font-semibold mb-4">WPM Progression</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={wpmTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="session" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a" }} />
                <Legend />
                <Line type="monotone" dataKey="avg" stroke="#3b82f6" strokeWidth={2} name="Average WPM" />
                <Line type="monotone" dataKey="max" stroke="#8b5cf6" strokeWidth={2} name="Max WPM" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Trend Distribution */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-xl font-semibold mb-4">Performance Trends</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: "Improving", value: trendSummary.improving },
                    { name: "Stable", value: trendSummary.stable },
                    { name: "Declining", value: trendSummary.declining },
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {COLORS.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Accuracy Trend */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-xl font-semibold mb-4">Accuracy Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={accuracyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="session" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a" }} />
                <Bar dataKey="accuracy" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Consistency Trend */}
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
            <h2 className="text-xl font-semibold mb-4">Consistency Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={consistencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="session" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a" }} />
                <Line type="monotone" dataKey="consistency" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Sessions</h2>
          <div className="space-y-3">
            {results.slice(0, 5).map((result, idx) => (
              <div key={idx} className="bg-zinc-900 rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold">{result.filename}</p>
                  <p className="text-sm text-zinc-500">{new Date(result.upload_date).toLocaleString()}</p>
                </div>
                <div className="flex gap-6">
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">WPM</p>
                    <p className="text-lg font-bold">{Math.round(result.features.avg_wpm)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">Accuracy</p>
                    <p className="text-lg font-bold">{Math.round(result.features.avg_accuracy)}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-zinc-500">Trend</p>
                    <p className={`text-lg font-bold ${result.analysis.trend === "improving" ? "text-green-400" : result.analysis.trend === "declining" ? "text-red-400" : "text-zinc-400"}`}>
                      {result.analysis.trend}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
