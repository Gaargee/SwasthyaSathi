import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Brain,
  Home,
  Activity,
  Keyboard,
  Clock,
  TrendingUp,
  Users,
  Settings,
  ChevronRight,
  AlertCircle,
  TrendingDown,
  Minus,
  ArrowUpRight
} from "lucide-react";
import { Button } from "../components/ui/button";
import { CircularGauge } from "../components/CircularGauge";
import { TypingRhythmChart } from "../components/charts/TypingRhythmChart";
import { SpeechPauseHeatmap } from "../components/charts/SpeechPauseHeatmap";
import { ResponseLatencyChart } from "../components/charts/ResponseLatencyChart";
import { RadarComparisonChart } from "../components/charts/RadarComparisonChart";
import { CognitiveDigitalTwin } from "../components/CognitiveDigitalTwin";

const navItems = [
  { icon: Home, label: "Overview", path: "/dashboard" },
  { icon: Brain, label: "Cognitive Score", path: "/dashboard" },
  { icon: Activity, label: "Speech Analytics", path: "/dashboard" },
  { icon: Keyboard, label: "Typing Metrics", path: "/dashboard" },
  { icon: Clock, label: "Response Latency", path: "/dashboard" },
  { icon: TrendingUp, label: "Baseline Comparison", path: "/dashboard" },
  { icon: Users, label: "Family Insights", path: "/family-insights" },
  { icon: Settings, label: "Settings", path: "/dashboard" },
];

const topCards = [
  {
    title: "Cognitive Stability Score",
    value: 87,
    type: "gauge",
    subtitle: "Out of 100",
    trend: "stable"
  },
  {
    title: "Weekly Deviation",
    value: "+2.3%",
    subtitle: "From baseline",
    trend: "up",
    isPercentage: true
  },
  {
    title: "AI Confidence",
    value: 94,
    subtitle: "High confidence",
    trend: "stable",
    isPercentage: true
  },
  {
    title: "Baseline Health",
    value: "Stable",
    subtitle: "All metrics normal",
    trend: "stable",
    isStatus: true
  },
];

export function DashboardPage() {
  const [activeNav, setActiveNav] = useState("Overview");

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: 0 }}
        className="w-72 bg-white border-r border-border flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[12px] flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">
              <span className="bg-gradient-to-r from-primary to-[#6B6AFF] bg-clip-text text-transparent">
                NeuroPulse
              </span>{" "}
              <span className="text-foreground">AI</span>
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;
            return (
              <Link key={item.label} to={item.path}>
                <motion.button
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveNav(item.label)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-[12px] transition-all ${
                    isActive
                      ? "bg-primary text-white shadow-md"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                </motion.button>
              </Link>
            );
          })}
        </nav>

        {/* User info */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-[12px]">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-[#6EDCC4] rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm text-foreground truncate">John Doe</div>
              <div className="text-xs text-muted-foreground">Patient ID: 2847</div>
            </div>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[1600px] mx-auto p-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold mb-2">Cognitive Health Overview</h1>
            <p className="text-muted-foreground">
              Real-time monitoring of your cognitive behavioral patterns
            </p>
          </motion.div>

          {/* Top Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-4 gap-6 mb-8"
          >
            {topCards.map((card, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="bg-white rounded-[20px] p-6 border border-border shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-sm text-muted-foreground font-medium">{card.title}</h3>
                  {card.trend === "up" ? (
                    <TrendingUp className="w-4 h-4 text-green-500" />
                  ) : card.trend === "down" ? (
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  ) : (
                    <Minus className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                
                {card.type === "gauge" ? (
                  <div className="flex justify-center mb-2">
                    <CircularGauge value={card.value} size={120} />
                  </div>
                ) : card.isStatus ? (
                  <div className="mb-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-semibold">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      {card.value}
                    </div>
                  </div>
                ) : (
                  <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-[#6B6AFF] bg-clip-text text-transparent">
                    {card.value}{card.isPercentage && '%'}
                  </div>
                )}
                
                <p className="text-xs text-muted-foreground">{card.subtitle}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Charts Section */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Typing Rhythm Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="col-span-2 bg-white rounded-[20px] p-6 border border-border shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-1">Typing Rhythm Analysis</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Average typing speed and consistency over the past 7 days
              </p>
              <TypingRhythmChart />
            </motion.div>

            {/* Radar Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-white rounded-[20px] p-6 border border-border shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-1">Baseline vs Current</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Multi-dimensional comparison
              </p>
              <RadarComparisonChart />
            </motion.div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Speech Pause Heatmap */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="col-span-2 bg-white rounded-[20px] p-6 border border-border shadow-sm"
            >
              <h3 className="text-lg font-semibold mb-1">Speech Pause Patterns</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Hesitation frequency throughout the day
              </p>
              <SpeechPauseHeatmap />
            </motion.div>

            {/* AI Insights Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-gradient-to-br from-primary/5 to-accent/10 rounded-[20px] p-6 border border-primary/20"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[10px] flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-semibold">AI Insights</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-white/80 backdrop-blur rounded-[16px] p-4 border border-border/50">
                  <div className="flex items-start gap-3 mb-2">
                    <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm mb-1">Speech Pattern</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Mild increase in speech hesitation detected during afternoon hours
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Risk Level</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      Low
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Trend Direction</span>
                    <div className="flex items-center gap-1 text-green-600">
                      <ArrowUpRight className="w-4 h-4" />
                      <span className="text-xs font-semibold">Improving</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full rounded-[12px] bg-primary hover:bg-primary/90">
                  View Detailed Analysis
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Response Latency Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-[20px] p-6 border border-border shadow-sm mb-8"
          >
            <h3 className="text-lg font-semibold mb-1">Response Latency Distribution</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Time taken to respond to prompts across different categories
            </p>
            <ResponseLatencyChart />
          </motion.div>

          {/* Cognitive Digital Twin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <CognitiveDigitalTwin />
          </motion.div>
        </div>
      </div>
    </div>
  );
}