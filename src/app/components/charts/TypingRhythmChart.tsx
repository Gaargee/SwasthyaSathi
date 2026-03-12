import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const data = [
  { day: "Mon", speed: 65, consistency: 82 },
  { day: "Tue", speed: 68, consistency: 85 },
  { day: "Wed", speed: 62, consistency: 78 },
  { day: "Thu", speed: 70, consistency: 88 },
  { day: "Fri", speed: 67, consistency: 84 },
  { day: "Sat", speed: 64, consistency: 80 },
  { day: "Sun", speed: 69, consistency: 86 },
];

export function TypingRhythmChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4C5BFF" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#4C5BFF" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorConsistency" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#B8F2E6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#B8F2E6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#F5F7FA" vertical={false} />
        <XAxis
          dataKey="day"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6B7280", fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6B7280", fontSize: 12 }}
          domain={[0, 100]}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #E9EAFE",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
          cursor={{ stroke: "#4C5BFF", strokeWidth: 2, strokeDasharray: "5 5" }}
        />
        <Area
          type="monotone"
          dataKey="consistency"
          stroke="#B8F2E6"
          strokeWidth={3}
          fill="url(#colorConsistency)"
          name="Consistency %"
        />
        <Area
          type="monotone"
          dataKey="speed"
          stroke="#4C5BFF"
          strokeWidth={3}
          fill="url(#colorSpeed)"
          name="Speed (WPM)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
