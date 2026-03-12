import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { metric: "Memory", baseline: 85, current: 87 },
  { metric: "Attention", baseline: 78, current: 82 },
  { metric: "Language", baseline: 92, current: 90 },
  { metric: "Executive", baseline: 88, current: 89 },
  { metric: "Processing", baseline: 80, current: 84 },
];

export function RadarComparisonChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <RadarChart data={data}>
        <PolarGrid stroke="#E9EAFE" />
        <PolarAngleAxis
          dataKey="metric"
          tick={{ fill: "#6B7280", fontSize: 11 }}
        />
        <PolarRadiusAxis
          angle={90}
          domain={[0, 100]}
          tick={{ fill: "#6B7280", fontSize: 10 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "white",
            border: "1px solid #E9EAFE",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        />
        <Radar
          name="Baseline"
          dataKey="baseline"
          stroke="#B8F2E6"
          fill="#B8F2E6"
          fillOpacity={0.3}
          strokeWidth={2}
        />
        <Radar
          name="Current"
          dataKey="current"
          stroke="#4C5BFF"
          fill="#4C5BFF"
          fillOpacity={0.3}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
