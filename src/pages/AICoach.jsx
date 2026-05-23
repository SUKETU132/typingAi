import { useState, useEffect } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import { getLatestResult, getResultsHistory } from "../services/api";
import { Brain, Zap, Target, AlertCircle, TrendingUp, BookOpen } from "lucide-react";

const AICoach = () => {
  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const latestRes = await getLatestResult();
        const historyRes = await getResultsHistory(10);

        if (latestRes.success && latestRes.data) {
          setLatest(latestRes.data);
        }
        if (historyRes.success && historyRes.data) {
          setHistory(historyRes.data);
        }

        if (!latestRes.success && !historyRes.success) {
          setError("No data available");
        }
      } catch (err) {
        setError("Failed to load AI Coach data");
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
            <p className="text-zinc-400">Loading AI Coach...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error || !latest) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <p className="text-red-400 mb-4">{error || "No data available"}</p>
            <p className="text-zinc-500">Upload a CSV file to get personalized coaching</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const analysis = latest.analysis || {};
  const recommendations = latest.recommendations || [];

  // Generate personalized coaching tips
  const getCoachingTips = () => {
    const tips = [];

    // Speed coaching
    if (analysis.current_wpm < 80) {
      tips.push({
        category: "Speed Development",
        icon: Zap,
        color: "from-orange-900/20 to-orange-900/5",
        borderColor: "border-orange-800/30",
        titleColor: "text-orange-300",
        tips: [
          "Practice speed drills at 60-80 WPM to build muscle memory",
          "Use a consistent home row finger position",
          "Focus on smooth transitions between keys",
          "Do 5-minute speed bursts daily before other practice",
        ],
      });
    } else if (analysis.current_wpm < 100) {
      tips.push({
        category: "Speed Improvement",
        icon: TrendingUp,
        color: "from-blue-900/20 to-blue-900/5",
        borderColor: "border-blue-800/30",
        titleColor: "text-blue-300",
        tips: [
          "Push speed limits in practice sessions gradually",
          "Practice at 10-20 WPM above your comfort zone",
          "Use typing games for speed improvement",
          "Time yourself weekly to track progress",
        ],
      });
    }

    // Accuracy coaching
    if (analysis.current_accuracy < 95) {
      tips.push({
        category: "Accuracy Focus",
        icon: AlertCircle,
        color: "from-amber-900/20 to-amber-900/5",
        borderColor: "border-amber-800/30",
        titleColor: "text-amber-300",
        tips: [
          "Slow down to 70% of your max speed for accuracy drills",
          "Focus on each keystroke deliberately",
          "Use accuracy-focused typing programs",
          "Practice mistyped words repeatedly until perfect",
        ],
      });
    }

    // Consistency coaching
    if (analysis.current_consistency < 80) {
      tips.push({
        category: "Consistency Building",
        icon: Target,
        color: "from-green-900/20 to-green-900/5",
        borderColor: "border-green-800/30",
        titleColor: "text-green-300",
        tips: [
          "Practice 2-3 minute sessions to build endurance",
          "Keep your hands warm before typing",
          "Maintain proper posture and ergonomics",
          "Practice during the same time daily for habit building",
        ],
      });
    } else if (analysis.current_consistency < 85) {
      tips.push({
        category: "Consistency Improvement",
        icon: Target,
        color: "from-green-900/20 to-green-900/5",
        borderColor: "border-green-800/30",
        titleColor: "text-green-300",
        tips: [
          "Try 5-10 minute sessions to increase stamina",
          "Take breaks every 15 minutes",
          "Stay hydrated during practice",
          "Consistency comes with regular practice",
        ],
      });
    }

    // Fatigue coaching
    if (analysis.fatigue_risk === "high") {
      tips.push({
        category: "Fatigue Management",
        icon: Zap,
        color: "from-red-900/20 to-red-900/5",
        borderColor: "border-red-800/30",
        titleColor: "text-red-300",
        tips: [
          "Take 5-minute breaks every 15 minutes of practice",
          "Stretch your wrists, fingers, and shoulders",
          "Practice less frequently but with higher quality",
          "Consider your practice time - reduce if fatigued",
        ],
      });
    }

    // Trend coaching
    if (analysis.trend === "improving") {
      tips.push({
        category: "Progress Momentum",
        icon: TrendingUp,
        color: "from-green-900/20 to-green-900/5",
        borderColor: "border-green-800/30",
        titleColor: "text-green-300",
        tips: [
          "Excellent progress! Keep up the consistent practice",
          "Challenge yourself with harder texts or longer sessions",
          "Set a new goal for the next improvement milestone",
          "Share your progress to stay motivated",
        ],
      });
    } else if (analysis.trend === "declining") {
      tips.push({
        category: "Performance Recovery",
        icon: AlertCircle,
        color: "from-red-900/20 to-red-900/5",
        borderColor: "border-red-800/30",
        titleColor: "text-red-300",
        tips: [
          "Take a 2-3 day break to rest and reset",
          "Return to fundamentals with accuracy drills",
          "Review your posture and setup",
          "Reduce pressure - focus on enjoyment over performance",
        ],
      });
    }

    return tips;
  };

  const coachingTips = getCoachingTips();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Brain className="w-8 h-8 text-blue-400" />
            <h1 className="text-4xl font-bold">AI Coach</h1>
          </div>
          <p className="text-zinc-500">Personalized coaching based on your typing performance</p>
        </div>

        {/* Current Status */}
        {latest && (
          <div className="bg-gradient-to-r from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl md:rounded-3xl p-5 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Your Current Status</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
              <div className="bg-zinc-900 rounded-xl md:rounded-2xl p-4">
                <p className="text-zinc-500 text-xs md:text-sm mb-1">Current WPM</p>
                <p className="text-2xl sm:text-3xl font-bold">{Math.round(analysis.current_wpm || 0)}</p>
              </div>
              <div className="bg-zinc-900 rounded-xl md:rounded-2xl p-4">
                <p className="text-zinc-500 text-xs md:text-sm mb-1">Accuracy</p>
                <p className="text-2xl sm:text-3xl font-bold">{Math.round(analysis.current_accuracy || 0)}%</p>
              </div>
              <div className="bg-zinc-900 rounded-xl md:rounded-2xl p-4">
                <p className="text-zinc-500 text-xs md:text-sm mb-1">Consistency</p>
                <p className="text-2xl sm:text-3xl font-bold">{Math.round(analysis.current_consistency || 0)}%</p>
              </div>
              <div className="bg-zinc-900 rounded-xl md:rounded-2xl p-4 overflow-hidden">
                <p className="text-zinc-500 text-xs md:text-sm mb-1">Trend</p>
                <p className={`text-xl sm:text-3xl font-bold capitalize truncate ${analysis.trend === "improving" ? "text-green-400" : analysis.trend === "declining" ? "text-red-400" : "text-zinc-400"}`}>
                  {analysis.trend || "stable"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Coaching Tips */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Personalized Coaching</h2>

          {coachingTips.length > 0 ? (
            coachingTips.map((section, idx) => {
              const IconComponent = section.icon;
              return (
                <div key={idx} className={`bg-gradient-to-br ${section.color} border ${section.borderColor} rounded-3xl p-8`}>
                  <div className="flex items-center gap-3 mb-6">
                    <IconComponent className={`w-8 h-8 ${section.titleColor}`} />
                    <h3 className={`text-2xl font-bold ${section.titleColor}`}>{section.category}</h3>
                  </div>

                  <div className="space-y-3">
                    {section.tips.map((tip, tipIdx) => (
                      <div key={tipIdx} className="bg-zinc-900/50 rounded-xl p-4 flex gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${section.titleColor} bg-opacity-20`}>
                          <span className="text-sm font-bold">{tipIdx + 1}</span>
                        </div>
                        <p className="text-zinc-300 leading-relaxed">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 text-center">
              <p className="text-zinc-400">No specific coaching needed - you're doing great! Keep practicing.</p>
            </div>
          )}
        </div>

        {/* Backend Recommendations */}
        {recommendations && recommendations.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">AI Recommendations</h2>
            <div className="space-y-3">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex gap-4">
                  <BookOpen className="w-6 h-6 text-blue-400 flex-shrink-0 mt-1" />
                  <p className="text-zinc-300">
                    {typeof rec === "string" ? rec : rec.message || rec}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Progress Tracker */}
        {history.length > 1 && (
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">Your Progress</h2>
            <div className="space-y-3">
              {history.slice(0, 5).map((result, idx) => (
                <div key={idx} className="bg-zinc-900 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">Session {history.length - idx}</p>
                    <p className="text-sm text-zinc-500">{new Date(result.upload_date).toLocaleDateString()}</p>
                  </div>
                  <div className="flex gap-8">
                    <div className="text-right">
                      <p className="text-xs text-zinc-500 mb-1">WPM</p>
                      <p className="text-lg font-bold">{Math.round(result.features.avg_wpm)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-zinc-500 mb-1">ACC</p>
                      <p className="text-lg font-bold">{Math.round(result.features.avg_accuracy)}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-zinc-500 mb-1">CONS</p>
                      <p className="text-lg font-bold">{Math.round(result.features.avg_consistency)}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AICoach;
