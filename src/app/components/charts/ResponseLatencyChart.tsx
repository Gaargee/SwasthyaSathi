import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { category: "Visual", current: 320, baseline: 280 },
  { category: "Auditory", current: 410, baseline: 380 },
  { category: "Memory", current: 520, baseline: 500 },
  { category: "Problem Solving", current: 680, baseline: 650 },
  { category: "Pattern Recognition", current: 450, baseline: 420 },
];

export function ResponseLatencyChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} barGap={8}>
        <CartesianGrid strokeDasharray="3 3" stroke="#F5F7FA" vertical={false} />
        <XAxis
          dataKey="category"
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6B7280", fontSize: 12 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: "#6B7280", fontSize: 12 }}
          label={{ value: "Response Time (ms)", angle: -90, position: "insideLeft", fill: "#6B7280" }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #E9EAFE",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
          cursor={{ fill: "rgba(76, 91, 255, 0.05)" }}
        />
        <Legend
          wrapperStyle={{ paddingTop: "20px" }}
          iconType="circle"
        />
        <Bar dataKey="baseline" fill="#E9EAFE" radius={[8, 8, 0, 0]} name="Baseline" />
        <Bar dataKey="current" fill="#4C5BFF" radius={[8, 8, 0, 0]} name="Current" />
      </BarChart>
    </ResponsiveContainer>
  );
}
