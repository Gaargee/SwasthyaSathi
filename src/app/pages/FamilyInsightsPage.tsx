import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Brain,
  ArrowLeft,
  Download,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Shield,
  Users,
  Calendar,
  Activity
} from "lucide-react";
import { Button } from "../components/ui/button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const weeklyData = [
  { date: "Feb 10", score: 85, trend: "stable" },
  { date: "Feb 11", score: 87, trend: "up" },
  { date: "Feb 12", score: 84, trend: "down" },
  { date: "Feb 13", score: 86, trend: "up" },
  { date: "Feb 14", score: 88, trend: "up" },
  { date: "Feb 15", score: 87, trend: "stable" },
  { date: "Feb 16", score: 89, trend: "up" },
];

export function FamilyInsightsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <div className="bg-white border-b border-border">
        <div className="max-w-[1400px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/dashboard">
                <Button variant="ghost" className="rounded-[12px]">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="w-px h-8 bg-border" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-[#6B6AFF] rounded-[12px] flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Family Insights Dashboard</h1>
                  <p className="text-sm text-muted-foreground">Caregiver view for John Doe</p>
                </div>
              </div>
            </div>

            <Button className="rounded-[12px] bg-primary hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Download PDF Report
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto p-8">
        {/* Alert Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-[20px] p-6 mb-8 flex items-start gap-4"
        >
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
            <CheckCircle className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-green-900 mb-1">All Systems Normal</h3>
            <p className="text-sm text-green-700">
              No significant cognitive deviations detected in the past 7 days. All metrics are within healthy baselines.
            </p>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-[20px] p-6 border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded-[12px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold">Current Score</h3>
            </div>
            <div className="text-3xl font-bold text-primary mb-1">89</div>
            <p className="text-sm text-muted-foreground">+2 from last week</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-[20px] p-6 border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent/30 rounded-[12px] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent-foreground" />
              </div>
              <h3 className="font-semibold">Weekly Trend</h3>
            </div>
            <div className="text-3xl font-bold text-green-600 mb-1">↑ 2.4%</div>
            <p className="text-sm text-muted-foreground">Improving</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-[20px] p-6 border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-secondary/50 rounded-[12px] flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold">Active Days</h3>
            </div>
            <div className="text-3xl font-bold text-primary mb-1">7/7</div>
            <p className="text-sm text-muted-foreground">This week</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-[20px] p-6 border border-border"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-[12px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold">Alert Level</h3>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className="text-sm font-semibold text-green-700">Low Risk</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {/* Weekly Report Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="col-span-2 bg-white rounded-[20px] p-6 border border-border"
          >
            <h3 className="text-lg font-semibold mb-1">Cognitive Trend (7 Days)</h3>
            <p className="text-sm text-muted-foreground mb-6">Daily cognitive stability scores</p>
            
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={weeklyData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4C5BFF" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4C5BFF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F5F7FA" vertical={false} />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6B7280", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#6B7280", fontSize: 12 }}
                  domain={[70, 100]}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #E9EAFE",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#4C5BFF"
                  strokeWidth={3}
                  dot={{ fill: "#4C5BFF", r: 5 }}
                  activeDot={{ r: 7 }}
                  name="Cognitive Score"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Alert Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-white rounded-[20px] p-6 border border-border"
          >
            <h3 className="text-lg font-semibold mb-4">Recent Alerts</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-[16px] border border-green-200">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-green-900 mb-1">All Clear</div>
                  <div className="text-xs text-green-700">No concerns detected</div>
                  <div className="text-xs text-green-600 mt-1">Today, 9:00 AM</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-[16px] border border-blue-200">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-blue-900 mb-1">Positive Trend</div>
                  <div className="text-xs text-blue-700">Week-over-week improvement</div>
                  <div className="text-xs text-blue-600 mt-1">Feb 16</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-[16px] border border-primary/20">
                <Brain className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-medium text-foreground mb-1">Baseline Updated</div>
                  <div className="text-xs text-muted-foreground">Monthly recalibration complete</div>
                  <div className="text-xs text-primary mt-1">Feb 15</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Behavioral Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-[20px] p-6 border border-border mb-8"
        >
          <h3 className="text-lg font-semibold mb-4">Weekly Behavioral Summary</h3>
          
          <div className="grid grid-cols-3 gap-6">
            <div className="p-4 bg-secondary/30 rounded-[16px]">
              <div className="text-sm text-muted-foreground mb-1">Speech Patterns</div>
              <div className="text-2xl font-bold text-primary mb-2">Stable</div>
              <p className="text-xs text-muted-foreground">
                Consistent articulation and pause patterns throughout the week
              </p>
            </div>

            <div className="p-4 bg-accent/20 rounded-[16px]">
              <div className="text-sm text-muted-foreground mb-1">Typing Rhythm</div>
              <div className="text-2xl font-bold text-primary mb-2">Improving</div>
              <p className="text-xs text-muted-foreground">
                Speed increased by 4% with maintained accuracy
              </p>
            </div>

            <div className="p-4 bg-secondary/30 rounded-[16px]">
              <div className="text-sm text-muted-foreground mb-1">Response Time</div>
              <div className="text-2xl font-bold text-primary mb-2">Normal</div>
              <p className="text-xs text-muted-foreground">
                All response latencies within expected ranges
              </p>
            </div>
          </div>
        </motion.div>

        {/* Data Sharing Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-gradient-to-br from-secondary/30 to-accent/20 rounded-[20px] p-6 border border-border"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-[12px] flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Secure Data Sharing</h3>
                <p className="text-sm text-muted-foreground">Control who has access to this information</p>
              </div>
            </div>

            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/60 backdrop-blur rounded-[12px] p-4 text-center">
              <Users className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">3 Caregivers</div>
              <div className="text-xs text-muted-foreground">Have access</div>
            </div>
            <div className="bg-white/60 backdrop-blur rounded-[12px] p-4 text-center">
              <Brain className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">1 Physician</div>
              <div className="text-xs text-muted-foreground">Authorized</div>
            </div>
            <div className="bg-white/60 backdrop-blur rounded-[12px] p-4 text-center">
              <Shield className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-sm font-medium">HIPAA Compliant</div>
              <div className="text-xs text-muted-foreground">End-to-end encrypted</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
